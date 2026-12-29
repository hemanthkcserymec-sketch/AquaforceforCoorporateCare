import './envLoader.js';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import { db, initDatabase } from './db.js';
import { CORPORATE_APPLICATIONS, COMPARISON_ROWS, TECH_SPECS, WHAT_IN_THE_BOX } from './data.js';
import { registerGigBackendRoutes } from './gigApiRouter.js';

initDatabase();

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(
  express.json({
    verify: (req: Request & { rawBody?: Buffer }, _res, buf) => {
      req.rawBody = buf;
    },
  })
);
app.use(
  express.urlencoded({
    extended: true,
    verify: (req: Request & { rawBody?: Buffer }, _res, buf) => {
      req.rawBody = buf;
    },
  })
);

// Mount all 41 GIG_Workers API routes first so they take priority
registerGigBackendRoutes(app);

interface AuthRequest extends Request {
  userId?: number;
}

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length > 10) return digits.slice(-10);
  return digits;
}

function authenticateOptional(req: AuthRequest, _res: Response, next: NextFunction): void {
  const auth = req.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) {
    const token = auth.slice(7).trim();
    const row = db
      .prepare('SELECT user_id, expires_at FROM auth_tokens WHERE token = ?')
      .get(token) as { user_id: number; expires_at: number } | undefined;
    if (row && row.expires_at > Date.now()) {
      req.userId = row.user_id;
    }
  }
  next();
}

function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  authenticateOptional(req, res, () => {
    if (!req.userId) {
      res.status(401).json({ error: 'Authentication required. Please verify your mobile number.' });
      return;
    }
    next();
  });
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, service: 'aquaforce-corporate-care-api', timestamp: new Date().toISOString() });
});

app.get('/api/product', (_req: Request, res: Response) => {
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get('aquaforce-1400') as Record<string, unknown>;
  const salePrice = Number(product.sale_price);
  const mrp = Number(product.mrp);
  res.json({
    product: {
      ...product,
      carry_bag_included: Boolean(product.carry_bag_included),
      savings_amount: mrp - salePrice,
      emi_plans: [
        { months: 3, monthly: Math.round(salePrice / 3), label: '3 Months No-Cost EMI' },
        { months: 6, monthly: Math.round(salePrice / 6), label: '6 Months No-Cost EMI' },
        { months: 9, monthly: Math.round(salePrice / 9), label: '9 Months No-Cost EMI' },
      ],
      colors: [
        { id: 'Blue', name: 'Corporate Blue', hex: '#0066CC', image: '/images/aquaforce-blue.png' },
        { id: 'Yellow', name: 'Industrial Yellow', hex: '#EAB308', image: '/images/how-it-works-bg.png' },
      ],
      highlights: [
        { title: 'Battery Powered', desc: 'No cables, no power sockets, no fixed setup needed during washing.' },
        { title: 'Lightweight Design', desc: 'Portable dual-module chassis easy to carry across facility zones.' },
        { title: 'Go Cordless', desc: 'Clean entrances, walkways and bays up to 3 hours continuously.' },
      ],
      specs: TECH_SPECS,
      whatsInTheBox: WHAT_IN_THE_BOX,
      applications: CORPORATE_APPLICATIONS,
      comparisonRows: COMPARISON_ROWS,
    },
  });
});

app.get('/api/reviews', (_req: Request, res: Response) => {
  const reviews = db.prepare('SELECT * FROM reviews ORDER BY id ASC').all();
  res.json({ reviews });
});

// OTP Auth Flow (Flow 3: Verify Mobile -> Verify OTP -> Checkout / My Account)
app.post('/api/auth/send-otp', (req: Request, res: Response) => {
  const rawName = String(req.body?.name ?? '').trim();
  const phone = normalizePhone(String(req.body?.phone ?? ''));

  if (phone.length !== 10 || !/^[6-9]\d{9}$/.test(phone)) {
    res.status(400).json({ error: 'Please enter a valid 10-digit Indian mobile number.' });
    return;
  }

  const name = rawName || 'Facility Buyer';
  const sessionId = crypto.randomUUID();
  const otpCode = String(Math.floor(100000 + Math.random() * 900000));
  const expiresAt = Date.now() + 10 * 60 * 1000;

  db.prepare(
    'INSERT INTO otp_sessions (id, phone, name, otp_code, expires_at) VALUES (?, ?, ?, ?, ?)'
  ).run(sessionId, phone, name, otpCode, expiresAt);

  res.json({
    sessionId,
    phone,
    maskedPhone: `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
    expiresInSeconds: 120,
    // Returned for instant interactive testing in local/staging environment
    devOtp: otpCode,
  });
});

app.post('/api/auth/verify-otp', (req: Request, res: Response) => {
  const sessionId = String(req.body?.sessionId ?? '').trim();
  const otp = String(req.body?.otp ?? '').trim();

  if (!sessionId || !/^\d{6}$/.test(otp)) {
    res.status(400).json({ error: 'Enter the 6-digit OTP sent to your mobile number.' });
    return;
  }

  const session = db
    .prepare('SELECT * FROM otp_sessions WHERE id = ?')
    .get(sessionId) as
    | { id: string; phone: string; name: string; otp_code: string; expires_at: number; verified: number }
    | undefined;

  if (!session) {
    res.status(404).json({ error: 'OTP session not found. Please request a new OTP.' });
    return;
  }
  if (session.expires_at < Date.now()) {
    res.status(400).json({ error: 'OTP expired. Please request a new OTP.' });
    return;
  }
  if (session.otp_code !== otp) {
    res.status(400).json({ error: 'Invalid OTP code. Please double-check and try again.' });
    return;
  }

  db.prepare('UPDATE otp_sessions SET verified = 1 WHERE id = ?').run(sessionId);

  let user = db.prepare('SELECT * FROM users WHERE phone = ?').get(session.phone) as
    | { id: number; name: string; phone: string; email: string | null; gstin: string | null; city: string | null }
    | undefined;

  if (!user) {
    const insert = db
      .prepare('INSERT INTO users (name, phone, verified) VALUES (?, ?, 1)')
      .run(session.name, session.phone);
    user = db.prepare('SELECT * FROM users WHERE id = ?').get(Number(insert.lastInsertRowid)) as typeof user;
  } else if (session.name && session.name !== 'Facility Buyer' && user.name !== session.name) {
    db.prepare('UPDATE users SET name = ? WHERE id = ?').run(session.name, user.id);
    user.name = session.name;
  }

  const token = crypto.randomBytes(24).toString('hex');
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
  db.prepare('INSERT INTO auth_tokens (token, user_id, expires_at) VALUES (?, ?, ?)').run(
    token,
    user!.id,
    expiresAt
  );

  const addresses = db.prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC').all(user!.id);

  res.json({
    token,
    user,
    addresses,
  });
});

// Demo quick-login for My Account preview
app.post('/api/auth/demo-login', (_req: Request, res: Response) => {
  const user = db.prepare('SELECT * FROM users WHERE phone = ?').get('9876543210') as { id: number } | undefined;
  if (!user) {
    res.status(404).json({ error: 'Demo user not found' });
    return;
  }
  const token = crypto.randomBytes(24).toString('hex');
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
  db.prepare('INSERT INTO auth_tokens (token, user_id, expires_at) VALUES (?, ?, ?)').run(token, user.id, expiresAt);
  res.json({ token, user });
});

// Account Endpoints
app.get('/api/account/me', requireAuth, (req: AuthRequest, res: Response) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.userId!);
  const addresses = db
    .prepare('SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC')
    .all(req.userId!);
  const orders = db
    .prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC')
    .all(req.userId!);
  const warranties = db
    .prepare('SELECT * FROM warranties WHERE user_id = ? ORDER BY id DESC')
    .all(req.userId!);

  res.json({ user, addresses, orders, warranties });
});

app.put('/api/account/profile', requireAuth, (req: AuthRequest, res: Response) => {
  const name = String(req.body?.name ?? '').trim();
  const email = String(req.body?.email ?? '').trim() || null;
  const gstin = String(req.body?.gstin ?? '').trim().toUpperCase() || null;
  const city = String(req.body?.city ?? '').trim() || null;

  if (!name) {
    res.status(400).json({ error: 'Name cannot be empty.' });
    return;
  }
  if (gstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gstin)) {
    res.status(400).json({ error: 'GSTIN must be a valid 15-character GST number (e.g. 27AABCU9603R1ZM).' });
    return;
  }

  db.prepare('UPDATE users SET name = ?, email = ?, gstin = ?, city = ? WHERE id = ?').run(
    name,
    email,
    gstin,
    city,
    req.userId!
  );
  const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(req.userId!);
  res.json({ user: updated });
});

app.post('/api/account/addresses', requireAuth, (req: AuthRequest, res: Response) => {
  const label = String(req.body?.label ?? 'Facility').trim();
  const addressLine = String(req.body?.addressLine ?? '').trim();
  const city = String(req.body?.city ?? '').trim();
  const state = String(req.body?.state ?? '').trim();
  const pincode = String(req.body?.pincode ?? '').trim();

  if (!addressLine || !city || !state || !/^\d{6}$/.test(pincode)) {
    res.status(400).json({ error: 'Provide complete street address, city, state, and a 6-digit pincode.' });
    return;
  }

  const info = db
    .prepare(
      'INSERT INTO addresses (user_id, label, address_line, city, state, pincode, is_default) VALUES (?, ?, ?, ?, ?, ?, 0)'
    )
    .run(req.userId!, label, addressLine, city, state, pincode);

  const address = db.prepare('SELECT * FROM addresses WHERE id = ?').get(Number(info.lastInsertRowid));
  res.status(201).json({ address });
});

app.delete('/api/account/addresses/:id', requireAuth, (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  db.prepare('DELETE FROM addresses WHERE id = ? AND user_id = ?').run(id, req.userId!);
  res.json({ deleted: true });
});

// Checkout & Orders (Commercial B2B V2.0 Pricing: ₹46,189 from ₹62,418 MRP = 26% OFF)
app.post('/api/orders', authenticateOptional, async (req: AuthRequest, res: Response) => {
  try {
    const customerName = String(req.body?.customerName ?? '').trim();
    const phone = normalizePhone(String(req.body?.phone ?? ''));
    const email = String(req.body?.email ?? '').trim();
    const gstin = String(req.body?.gstin ?? '').trim().toUpperCase() || null;
    const addressLine = String(req.body?.addressLine ?? '').trim();
    const city = String(req.body?.city ?? '').trim();
    const state = String(req.body?.state ?? '').trim();
    const pincode = String(req.body?.pincode ?? '').trim();
    const orderNotes = String(req.body?.orderNotes ?? '').trim() || null;
    const color = req.body?.color === 'Yellow' ? 'Yellow' : 'Blue';
    const quantity = Math.max(1, Math.min(25, Number(req.body?.quantity ?? 1) || 1));
    const paymentMethod = ['online', 'emi', 'cod'].includes(String(req.body?.paymentMethod))
      ? String(req.body.paymentMethod)
      : 'online';
    const emiMonths = paymentMethod === 'emi' ? Number(req.body?.emiMonths ?? 6) || 6 : null;

    if (!customerName || phone.length !== 10 || !email || !addressLine || !city || !state || !/^\d{6}$/.test(pincode)) {
      res.status(400).json({ error: 'Please complete all required customer and delivery address fields.' });
      return;
    }

    const product = db.prepare('SELECT * FROM products WHERE id = ?').get('aquaforce-1400') as {
      mrp: number;
      sale_price: number;
      cod_fee: number;
      upi_discount: number;
    };

    const mrpTotal = product.mrp * quantity;
    const subtotal = product.sale_price * quantity;
    const discountTotal = mrpTotal - subtotal;
    const upiDiscount = paymentMethod === 'online' ? product.upi_discount : 0;
    const codFee = paymentMethod === 'cod' ? product.cod_fee : 0;
    const shippingFee = 0;
    const totalAmount = subtotal - upiDiscount + codFee + shippingFee;
    const advancePaid = paymentMethod === 'cod' ? 999 : totalAmount;
    const balanceDue = paymentMethod === 'cod' ? totalAmount - advancePaid : 0;

    let userId = req.userId ?? null;
    if (!userId) {
      let existingUser = db.prepare('SELECT id FROM users WHERE phone = ?').get(phone) as { id: number } | undefined;
      if (!existingUser) {
        const created = db
          .prepare('INSERT INTO users (name, phone, email, gstin, city, verified) VALUES (?, ?, ?, ?, ?, 1)')
          .run(customerName, phone, email, gstin, city);
        userId = Number(created.lastInsertRowid);
      } else {
        userId = existingUser.id;
        db.prepare('UPDATE users SET email = COALESCE(email, ?), gstin = COALESCE(gstin, ?) WHERE id = ?').run(
          email,
          gstin,
          userId
        );
      }
    }

    const orderNumber = `AF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const result = db
      .prepare(
        `INSERT INTO orders (
          order_number, user_id, customer_name, phone, email, gstin,
          address_line, city, state, pincode, order_notes, color, quantity,
          payment_method, emi_months, mrp_total, discount_total, subtotal,
          upi_discount, cod_fee, shipping_fee, total_amount, advance_paid, balance_due, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        orderNumber,
        userId,
        customerName,
        phone,
        email,
        gstin,
        addressLine,
        city,
        state,
        pincode,
        orderNotes,
        color,
        quantity,
        paymentMethod,
        emiMonths,
        mrpTotal,
        discountTotal,
        subtotal,
        upiDiscount,
        codFee,
        shippingFee,
        totalAmount,
        advancePaid,
        balanceDue,
        paymentMethod === 'cod' ? 'Booking Confirmed (Advance Paid)' : 'Order Confirmed'
      );

    // Save address if user has none
    const addrCount = db.prepare('SELECT COUNT(*) as c FROM addresses WHERE user_id = ?').get(userId) as { c: number };
    if (addrCount.c === 0) {
      db.prepare(
        'INSERT INTO addresses (user_id, label, address_line, city, state, pincode, is_default) VALUES (?, ?, ?, ?, ?, ?, 1)'
      ).run(userId, 'Primary Delivery', addressLine, city, state, pincode);
    }

    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(result.lastInsertRowid));
    res.status(201).json({ order });
  } catch (err) {
    console.error('Order creation failed:', err);
    res.status(500).json({ error: 'Unable to create order. Please try again.' });
  }
});

app.get('/api/orders/:orderNumber', (req: Request, res: Response) => {
  const order = db.prepare('SELECT * FROM orders WHERE order_number = ?').get(String(req.params.orderNumber));
  if (!order) {
    res.status(404).json({ error: 'Order not found' });
    return;
  }
  res.json({ order });
});

app.get('/api/orders', authenticateOptional, (req: AuthRequest, res: Response) => {
  if (req.userId) {
    const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC').all(req.userId);
    res.json({ orders });
    return;
  }
  const phone = normalizePhone(String(req.query.phone ?? ''));
  if (phone.length === 10) {
    const orders = db.prepare('SELECT * FROM orders WHERE phone = ? ORDER BY id DESC').all(phone);
    res.json({ orders });
    return;
  }
  const orders = db.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 20').all();
  res.json({ orders });
});

// Dynamic UPI QR code generator for Checkout page
app.get('/api/payment/upi-qr', async (req: Request, res: Response) => {
  const amount = Math.max(1, Number(req.query.amount ?? 37974) || 37974);
  const ref = String(req.query.ref ?? 'AF1400');
  const upiUri = `upi://pay?pa=promec.amec@okaxis&pn=AMEC%20Mobility%20PROMEC&tr=${encodeURIComponent(ref)}&am=${amount}&cu=INR&tn=${encodeURIComponent('AquaForce 1400 Corporate Care')}`;
  const dataUrl = await QRCode.toDataURL(upiUri, { width: 220, margin: 1 });
  res.json({ upiUri, qrDataUrl: dataUrl, amount });
});

// Corporate Inquiry Flow (Flow 3: INQUIRE NOW -> Inquiry form -> Confirmation)
app.post('/api/inquiries', (req: Request, res: Response) => {
  const fullName = String(req.body?.fullName ?? '').trim();
  const companyName = String(req.body?.companyName ?? '').trim();
  const workEmail = String(req.body?.workEmail ?? '').trim();
  const phone = normalizePhone(String(req.body?.phone ?? ''));
  const quantity = String(req.body?.quantity ?? '').trim();
  const requirements = String(req.body?.requirements ?? '').trim();

  if (!fullName || !companyName || !workEmail || phone.length < 10 || !quantity) {
    res.status(400).json({ error: 'Please fill in full name, company, work email, phone number, and quantity.' });
    return;
  }

  const referenceCode = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;
  const resInsert = db
    .prepare(
      'INSERT INTO inquiries (reference_code, full_name, company_name, work_email, phone, quantity, requirements) VALUES (?, ?, ?, ?, ?, ?, ?)'
    )
    .run(referenceCode, fullName, companyName, workEmail, phone, quantity, requirements || 'Corporate facility demo & quote');

  const inquiry = db.prepare('SELECT * FROM inquiries WHERE id = ?').get(Number(resInsert.lastInsertRowid));
  res.status(201).json({ inquiry });
});

app.get('/api/inquiries', (_req: Request, res: Response) => {
  const inquiries = db.prepare('SELECT * FROM inquiries ORDER BY id DESC LIMIT 30').all();
  res.json({ inquiries });
});

// Warranty registration
app.post('/api/warranty', authenticateOptional, (req: AuthRequest, res: Response) => {
  const serialNumber = String(req.body?.serialNumber ?? '').trim().toUpperCase();
  const orderNumber = String(req.body?.orderNumber ?? '').trim().toUpperCase() || null;
  const purchaseDate = String(req.body?.purchaseDate ?? '').trim() || new Date().toISOString().slice(0, 10);
  const facilityName = String(req.body?.facilityName ?? '').trim() || null;

  if (!serialNumber || serialNumber.length < 6) {
    res.status(400).json({ error: 'Please enter a valid AquaForce® 1400 serial number.' });
    return;
  }

  const ins = db
    .prepare(
      'INSERT INTO warranties (user_id, serial_number, order_number, purchase_date, facility_name) VALUES (?, ?, ?, ?, ?)'
    )
    .run(req.userId ?? null, serialNumber, orderNumber, purchaseDate, facilityName);
  const warranty = db.prepare('SELECT * FROM warranties WHERE id = ?').get(Number(ins.lastInsertRowid));
  res.status(201).json({ warranty });
});

// Contact callback
app.post('/api/contact', (req: Request, res: Response) => {
  const name = String(req.body?.name ?? '').trim();
  const phone = normalizePhone(String(req.body?.phone ?? ''));
  const email = String(req.body?.email ?? '').trim() || null;
  const message = String(req.body?.message ?? '').trim();

  if (!name || phone.length < 10 || !message) {
    res.status(400).json({ error: 'Please enter your name, 10-digit phone, and message.' });
    return;
  }

  const ins = db
    .prepare('INSERT INTO contact_requests (name, phone, email, message) VALUES (?, ?, ?, ?)')
    .run(name, phone, email, message);
  const contact = db.prepare('SELECT * FROM contact_requests WHERE id = ?').get(Number(ins.lastInsertRowid));
  res.status(201).json({ contact });
});

// Serve built React app in production
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`AquaForce Corporate Care API running on http://localhost:${PORT}`);
});
