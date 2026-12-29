import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'aquaforce.db');
export const db = new DatabaseSync(dbPath);

db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

export function initDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      mrp INTEGER NOT NULL,
      sale_price INTEGER NOT NULL,
      discount_percent INTEGER NOT NULL,
      cod_fee INTEGER NOT NULL DEFAULT 149,
      upi_discount INTEGER NOT NULL DEFAULT 25,
      shipping_fee INTEGER NOT NULL DEFAULT 0,
      carry_bag_included INTEGER NOT NULL DEFAULT 1,
      delivery_window TEXT NOT NULL,
      rating REAL NOT NULL,
      review_count INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL UNIQUE,
      email TEXT,
      gstin TEXT,
      city TEXT,
      verified INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS otp_sessions (
      id TEXT PRIMARY KEY,
      phone TEXT NOT NULL,
      name TEXT NOT NULL,
      otp_code TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      verified INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS auth_tokens (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS addresses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      label TEXT NOT NULL DEFAULT 'Office / Facility',
      address_line TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      pincode TEXT NOT NULL,
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT NOT NULL UNIQUE,
      user_id INTEGER,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      gstin TEXT,
      address_line TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      pincode TEXT NOT NULL,
      order_notes TEXT,
      color TEXT NOT NULL DEFAULT 'Blue',
      quantity INTEGER NOT NULL DEFAULT 1,
      payment_method TEXT NOT NULL,
      emi_months INTEGER,
      mrp_total INTEGER NOT NULL,
      discount_total INTEGER NOT NULL,
      subtotal INTEGER NOT NULL,
      upi_discount INTEGER NOT NULL DEFAULT 0,
      cod_fee INTEGER NOT NULL DEFAULT 0,
      shipping_fee INTEGER NOT NULL DEFAULT 0,
      total_amount INTEGER NOT NULL,
      advance_paid INTEGER NOT NULL DEFAULT 0,
      balance_due INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'Confirmed',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      company_name TEXT NOT NULL,
      work_email TEXT NOT NULL,
      phone TEXT NOT NULL,
      quantity TEXT NOT NULL,
      requirements TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Submitted',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS warranties (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      serial_number TEXT NOT NULL,
      order_number TEXT,
      purchase_date TEXT NOT NULL,
      facility_name TEXT,
      status TEXT NOT NULL DEFAULT 'Active · 1 Year Limited',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reviewer_name TEXT NOT NULL,
      reviewer_role TEXT NOT NULL,
      quote TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      avatar_color TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS commercial_orders (
      id TEXT PRIMARY KEY,
      invoice_number TEXT,
      phone TEXT NOT NULL,
      razorpay_order_id TEXT,
      idempotency_key TEXT,
      order_json TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS commercial_disputes (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      phone TEXT NOT NULL,
      dispute_json TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS commercial_support_tickets (
      id TEXT PRIMARY KEY,
      phone TEXT NOT NULL,
      order_id TEXT,
      ticket_json TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS commercial_profiles (
      phone TEXT PRIMARY KEY,
      profile_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Seed & sync product using Commercial B2B V2.0 pricing (₹46,189 from ₹62,418 MRP = 26% OFF)
  const existingProduct = db.prepare('SELECT id FROM products WHERE id = ?').get('aquaforce-1400');
  if (!existingProduct) {
    db.prepare(`
      INSERT INTO products (
        id, name, subtitle, mrp, sale_price, discount_percent,
        cod_fee, upi_discount, shipping_fee, carry_bag_included,
        delivery_window, rating, review_count
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'aquaforce-1400',
      'AquaForce® 1400',
      'Corporate & Facility Care Kit · Cordless High-Pressure Washer',
      62418,
      46189,
      26,
      149,
      25,
      0,
      1,
      'Deliver within 4-6 Days',
      4.8,
      215
    );
  } else {
    db.prepare(`
      UPDATE products
      SET mrp = 62418, sale_price = 46189, discount_percent = 26
      WHERE id = 'aquaforce-1400'
    `).run();
  }

  // Seed 9 Service Partner testimonials matching GIG_Workers / 2110:1018
  const gigReviews = [
    [
      'Karthik Rao',
      'Doorstep Multi-Service Cleaning Pro, Bengaluru',
      '"Car wash ke sath sath main AC outdoor units aur rooftop solar panels bhi clean karta hoon. Seedhi pe chadh ke wire carry karna bohot risky tha, lekin Aquaforce cordless hone se single-handedly koi bhi rooftop ya balcony job bina power socket ke kar leta hoon."',
      5,
      '#4F6D7A',
    ],
    [
      'Rahul Sharma',
      'Doorstep Wash Partner, Urban Company (Bengaluru)',
      '"Apartment basements mein socket dhoondne ke liye security guard se request karni padti thi. Ab Aquaforce battery se seedha 4–5 cars clean ho jaati hain aur ek hi portable bucket setup mein poora daily route fast cover hota hai."',
      5,
      '#2B5876',
    ],
    [
      'Suresh Verma',
      'Doorstep Auto Spa Specialist, Hyderabad',
      '"Gated societies mein hose pipe lagana allow nahi hota. Aquaforce bucket se paani siphon karta hai aur sirf 2 bucket mein poori SUV chamka deta hoon. Customers mera cordless setup dekh kar bohot impress hote hain aur direct regular monthly car wash package book karte hain."',
      5,
      '#7A3E48',
    ],
    [
      'Vikram Reddy',
      'Owner, QuickClean Mobile Detailing, Chennai',
      '"Maine 3 Aquaforce units apni mobile wash team ke liye li hain. Hamare riders bike pe carry karke din bhar societies mein travel karte hain. Battery backup solid hai, foam cannon quality top-class hai, aur har banda ab 30% zyada daily orders complete kar raha hai."',
      5,
      '#8C2F39',
    ],
    [
      'Rajesh Gupta',
      'Freelance Doorstep Detailing Partner, Delhi NCR',
      '"Pehle 40 meter ka heavy extension board leke ghoomta tha. Wire ulajhta tha aur multi-storey parking mein socket dhoondna sar-dard tha. Aquaforce ne mera kaam bohot aasan kar diya. Bas battery lagayi aur wash shuru. Mera daily income almost double ho gaya hai!"',
      5,
      '#3D5A80',
    ],
    [
      'Manoj Kumar',
      'Freelance Car & Bike Washer, Chandigarh',
      '"Motorcycle ke peeche carrier pe pura setup fix ho jata hai. Subah se shaam tak 6 cars aur 4 bikes easily wash kar leta hoon. 1400 PSI se wheel arches aur chassis ka hard mud turant saaf ho jata hai."',
      5,
      '#6B4E71',
    ],
    [
      'Arjun Mehta',
      'Two-Wheeler Mobile Detailer, Pune',
      '"Bike pe mobile detailing service chalata hoon. Pehle petrol generator carry karna padta tha jo heavy aur noisy tha. Aquaforce ka 1400 PSI pressure superb hai — chain grime, engine fins aur tyre mud bina kisi wire ke 15 minute mein clean. Mera daily fuel cost ₹250 bach gaya!"',
      5,
      '#3C6E71',
    ],
    [
      'Amit Patel',
      'Doorstep Car Care Partner, Mumbai',
      '"High-rise apartments ke podium parking mein paani ka tap aur plug point dono nahi milte. Aquaforce bucket se direct water lift karta hai. Thick snow foam spray dekh kar customers khush hoke 5-star rating dete hain aur mujhe har order pe achhi tip bhi milti hai!"',
      5,
      '#2E5266',
    ],
    [
      'Aditya Singh',
      'Independent Mobile Detailing Entrepreneur, Jaipur',
      '"Doorstep car wash business start karne ke liye expensive shop lene ki zaroorat nahi padi. Sirf ek bike aur ye Aquaforce machine se apna business shuru kiya. 1 mahine mein machine ki poori cost vasool ho gayi. Har cleaning professional ke paas ye honi chahiye!"',
      5,
      '#52677A',
    ],
  ] as const;

  const reviewCount = db.prepare('SELECT COUNT(*) as count FROM reviews').get() as { count: number };
  const hasOldSeed = db
    .prepare('SELECT id FROM reviews WHERE reviewer_role = ? LIMIT 1')
    .get('Facility Operations Lead, Bengaluru') as { id: number } | undefined;

  if (reviewCount.count === 0 || (reviewCount.count === 9 && hasOldSeed)) {
    db.exec('DELETE FROM reviews');
    const insertReview = db.prepare(`
      INSERT INTO reviews (reviewer_name, reviewer_role, quote, rating, avatar_color)
      VALUES (?, ?, ?, ?, ?)
    `);
    for (const r of gigReviews) {
      insertReview.run(...r);
    }
  }

  // Seed default demo user so My Account is immediately rich if accessed directly
  const demoUser = db.prepare('SELECT id FROM users WHERE phone = ?').get('9876543210') as { id: number } | undefined;
  if (!demoUser) {
    const res = db.prepare(`
      INSERT INTO users (name, phone, email, gstin, city, verified)
      VALUES (?, ?, ?, ?, ?, 1)
    `).run('Rahul Sharma', '9876543210', 'rahul.sharma@corporatecare.in', '27AABCU9603R1ZM', 'Nagpur');
    const userId = Number(res.lastInsertRowid);

    db.prepare(`
      INSERT INTO addresses (user_id, label, address_line, city, state, pincode, is_default)
      VALUES (?, ?, ?, ?, ?, ?, 1)
    `).run(userId, 'Corporate HQ', 'Plot 42, IT Park Road, MIHAN SEZ', 'Nagpur', 'Maharashtra', '440001');

    db.prepare(`
      INSERT INTO orders (
        order_number, user_id, customer_name, phone, email, gstin,
        address_line, city, state, pincode, order_notes, color, quantity,
        payment_method, emi_months, mrp_total, discount_total, subtotal,
        upi_discount, cod_fee, shipping_fee, total_amount, advance_paid, balance_due, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'AF-2026-1401',
      userId,
      'Rahul Sharma',
      '9876543210',
      'rahul.sharma@corporatecare.in',
      '27AABCU9603R1ZM',
      'Plot 42, IT Park Road, MIHAN SEZ',
      'Nagpur',
      'Maharashtra',
      '440001',
      'Deliver to Gate 2 Security Desk',
      'Blue',
      1,
      'online',
      null,
      62418,
      16229,
      46189,
      25,
      0,
      0,
      46164,
      46164,
      0,
      'Dispatched'
    );
  } else {
    db.prepare(`
      UPDATE orders
      SET mrp_total = 62418,
          discount_total = 16229,
          subtotal = 46189,
          total_amount = 46164,
          advance_paid = 46164
      WHERE order_number = 'AF-2026-1401' AND subtotal = 37999
    `).run();
  }
}
