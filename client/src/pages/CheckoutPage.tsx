import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, Lock, ShieldCheck } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { api, formatINR } from '../api';
import type { ProductData, UserProfile } from '../types';

interface CheckoutPageProps {
  product: ProductData | null;
  user: UserProfile | null;
  onBuyNow: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ product, user, onBuyNow }) => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const [color, setColor] = useState<'Blue' | 'Yellow'>(
    params.get('color') === 'Yellow' ? 'Yellow' : 'Blue'
  );
  const [quantity, setQuantity] = useState<number>(Math.max(1, Number(params.get('qty')) || 1));

  const [customerName, setCustomerName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [gstin, setGstin] = useState(user?.gstin ?? '');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState(user?.city ?? '');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<'online' | 'emi' | 'cod'>('online');
  const [emiMonths, setEmiMonths] = useState<number>(6);
  const [showQr, setShowQr] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      if (!customerName) setCustomerName(user.name);
      if (!phone) setPhone(user.phone);
      if (!email && user.email) setEmail(user.email);
      if (!gstin && user.gstin) setGstin(user.gstin);
    }
  }, [user]);

  const mrpUnit = product?.mrp ?? 62418;
  const saleUnit = product?.sale_price ?? 46189;
  const codFeeUnit = product?.cod_fee ?? 149;
  const upiDiscountUnit = product?.upi_discount ?? 25;

  const mrpTotal = mrpUnit * quantity;
  const subtotal = saleUnit * quantity;
  const discountTotal = mrpTotal - subtotal;
  const upiDiscount = paymentMethod === 'online' ? upiDiscountUnit : 0;
  const codFee = paymentMethod === 'cod' ? codFeeUnit : 0;
  const totalAmount = subtotal - upiDiscount + codFee;
  const advanceDue = paymentMethod === 'cod' ? 999 : totalAmount;
  const balanceDue = paymentMethod === 'cod' ? totalAmount - advanceDue : 0;

  useEffect(() => {
    if (paymentMethod === 'online' && showQr) {
      api
        .getUpiQr(totalAmount, `AF${quantity}${color[0]}`)
        .then((res) => setQrDataUrl(res.qrDataUrl))
        .catch(() => {});
    }
  }, [paymentMethod, showQr, totalAmount, quantity, color]);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setError('Please accept the terms and delivery updates consent.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const res = await api.createOrder({
        customerName,
        phone,
        email,
        gstin,
        addressLine,
        city,
        state: stateName,
        pincode,
        orderNotes,
        color,
        quantity,
        paymentMethod,
        emiMonths: paymentMethod === 'emi' ? emiMonths : undefined,
      });
      navigate(`/order/${res.order.order_number}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell" style={{ background: '#F8FAFC' }}>
      <div className="landing-canvas" style={{ background: '#F8FAFC' }}>
        <Navbar solid user={user} onBuyNow={onBuyNow} />

        <main style={{ width: '100%', maxWidth: 760, padding: '32px 20px 72px' }}>
          <form
            onSubmit={handlePlaceOrder}
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: 16,
              padding: 24,
              boxShadow: '0 10px 36px rgba(15, 23, 42, 0.06)',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            {/* Header Row (867:3) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link
                to="/product"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, color: '#0F1729' }}
              >
                <ArrowLeft size={16} /> Back to Product Details
              </Link>
              <span
                style={{
                  background: '#EFF6FF',
                  color: '#0066CC',
                  padding: '5px 12px',
                  borderRadius: 99,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                AquaForce® 1400 · {color} × {quantity}
              </span>
            </div>

            {/* Kit Quick Adjust */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 12,
                padding: 14,
                borderRadius: 10,
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img
                  src={color === 'Blue' ? '/images/aquaforce-blue.png' : '/images/how-it-works-bg.png'}
                  alt="AquaForce 1400"
                  style={{ width: 52, height: 52, borderRadius: 8, objectFit: 'cover', background: '#E9F3FF' }}
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>AquaForce® 1400 Corporate Care Kit</div>
                  <div style={{ fontSize: 12, color: '#64748B' }}>Carry bag + Vacuum accessories included</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <select
                  value={color}
                  onChange={(e) => setColor(e.target.value as 'Blue' | 'Yellow')}
                  style={{ height: 34, borderRadius: 6, border: '1px solid #CBD5E1', padding: '0 8px', fontSize: 13 }}
                >
                  <option value="Blue">Blue</option>
                  <option value="Yellow">Yellow</option>
                </select>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  style={{ height: 34, borderRadius: 6, border: '1px solid #CBD5E1', padding: '0 8px', fontSize: 13 }}
                >
                  {[1, 2, 3, 4, 5, 10].map((q) => (
                    <option key={q} value={q}>
                      Qty: {q}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Personal Information (867:10) */}
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: '#475569',
                  marginBottom: 14,
                  textTransform: 'uppercase',
                }}
              >
                Personal &amp; Corporate Information
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Full Name *</label>
                  <input
                    required
                    placeholder="Rahul Sharma"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Mobile Number *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Company GSTIN <span style={{ color: '#94A3B8', fontWeight: 400 }}>(Optional)</span>
                  </label>
                  <input
                    placeholder="27AABCU9603R1ZM"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                  />
                </div>
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', margin: 0 }} />

            {/* Delivery Address (867:36) */}
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: '#475569',
                  marginBottom: 14,
                  textTransform: 'uppercase',
                }}
              >
                Delivery Address
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Complete Delivery Address *
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Street name, corporate campus, building/wing, landmark"
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #CBD5E1', resize: 'vertical' }}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>City *</label>
                    <input
                      required
                      placeholder="Nagpur"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>State *</label>
                    <input
                      required
                      placeholder="Maharashtra"
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Pincode *</label>
                    <input
                      required
                      maxLength={6}
                      placeholder="440001"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Order Notes <span style={{ color: '#94A3B8', fontWeight: 400 }}>(Optional)</span>
                  </label>
                  <input
                    placeholder="Gate security instructions or preferred delivery hours"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 8, border: '1px solid #CBD5E1' }}
                  />
                </div>
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', margin: 0 }} />

            {/* Payment Method Section (867:67) */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#475569', textTransform: 'uppercase' }}>
                  Select Payment Method
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#16A34A',
                    background: '#ECFDF5',
                    padding: '4px 10px',
                    borderRadius: 99,
                  }}
                >
                  <Lock size={12} /> 100% SECURE CHECKOUT
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {/* Online / UPI */}
                <div
                  onClick={() => setPaymentMethod('online')}
                  style={{
                    border: paymentMethod === 'online' ? '2px solid #0066CC' : '1px solid #CBD5E1',
                    background: paymentMethod === 'online' ? '#F0F7FF' : '#FFFFFF',
                    borderRadius: 12,
                    padding: 16,
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>Pay Online / UPI Instant Discount</div>
                      <div style={{ fontSize: 13, color: '#475569', marginTop: 2 }}>
                        UPI QR (Paytm, PhonePe, GPay, BHIM), Cards &amp; Netbanking · Extra ₹25 off
                      </div>
                    </div>
                    <span style={{ fontWeight: 800, fontSize: 16, color: '#0066CC' }}>
                      {formatINR(subtotal - upiDiscountUnit)}
                    </span>
                  </div>

                  {paymentMethod === 'online' && (
                    <div
                      style={{
                        marginTop: 14,
                        padding: 14,
                        background: '#FFFFFF',
                        borderRadius: 10,
                        border: '1px solid #E2E8F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 16,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        {showQr && qrDataUrl ? (
                          <img
                            src={qrDataUrl}
                            alt="UPI QR Code"
                            style={{ width: 128, height: 128, borderRadius: 8, border: '1px solid #E2E8F0' }}
                          />
                        ) : (
                          <div
                            style={{
                              width: 128,
                              height: 128,
                              borderRadius: 8,
                              background: '#F1F5F9',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowQr(true);
                              }}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                                padding: '8px 12px',
                                borderRadius: 6,
                                border: '1px solid #CBD5E1',
                                background: '#FFFFFF',
                                fontWeight: 700,
                                fontSize: 12,
                              }}
                            >
                              <Eye size={14} /> Show QR
                            </button>
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 14 }}>Scan the QR using any UPI App</div>
                          <div style={{ fontSize: 12, color: '#64748B', marginTop: 4 }}>
                            Paytm · PhonePe · Google Pay · Amazon Pay · BHIM
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* No-Cost EMI */}
                <div
                  onClick={() => setPaymentMethod('emi')}
                  style={{
                    border: paymentMethod === 'emi' ? '2px solid #0066CC' : '1px solid #CBD5E1',
                    background: paymentMethod === 'emi' ? '#F0F7FF' : '#FFFFFF',
                    borderRadius: 12,
                    padding: 16,
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>No-Cost EMI</div>
                      <div style={{ fontSize: 13, color: '#475569', marginTop: 2 }}>
                        Split into monthly installments with 0% interest on corporate &amp; personal cards
                      </div>
                    </div>
                    <span
                      style={{
                        background: '#DBEAFE',
                        color: '#1D4ED8',
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '4px 8px',
                        borderRadius: 4,
                      }}
                    >
                      NO COST EMI
                    </span>
                  </div>

                  {paymentMethod === 'emi' && (
                    <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
                      {[3, 6, 9].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEmiMonths(m);
                          }}
                          style={{
                            padding: '8px 14px',
                            borderRadius: 8,
                            border: emiMonths === m ? '2px solid #0066CC' : '1px solid #CBD5E1',
                            background: '#FFFFFF',
                            fontWeight: 600,
                            fontSize: 13,
                          }}
                        >
                          {m} mo · {formatINR(Math.round(subtotal / m))}/mo
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Cash on Delivery */}
                <div
                  onClick={() => setPaymentMethod('cod')}
                  style={{
                    border: paymentMethod === 'cod' ? '2px solid #0066CC' : '1px solid #CBD5E1',
                    background: paymentMethod === 'cod' ? '#F0F7FF' : '#FFFFFF',
                    borderRadius: 12,
                    padding: 16,
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>Cash on Delivery (COD)</div>
                      <div style={{ fontSize: 13, color: '#475569', marginTop: 2 }}>
                        Pay ₹999 advance to confirm dispatch · Remaining {formatINR(subtotal + codFeeUnit - 999)} on delivery (COD fee ₹149 added)
                      </div>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 14, color: '#0F1729' }}>₹999 Now</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Price Breakdown Card (867:109) */}
            <div
              style={{
                background: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: 12,
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                fontSize: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <strong style={{ fontSize: 15 }}>Price Breakdown</strong>
                <span
                  style={{
                    background: '#E0F2FE',
                    color: '#0369A1',
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: 4,
                  }}
                >
                  Carry Bag + Vacuum Included
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Total MRP ({quantity} kit)</span>
                <span>{formatINR(mrpTotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16A34A' }}>
                <span>GIG / Launch Discount ({product?.discount_percent ?? 26}% OFF)</span>
                <span>−{formatINR(discountTotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {upiDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16A34A' }}>
                  <span>UPI Instant Discount</span>
                  <span>−{formatINR(upiDiscount)}</span>
                </div>
              )}
              {codFee > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>COD Fee</span>
                  <span>+{formatINR(codFee)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748B' }}>Shipping &amp; Handling</span>
                <span>
                  <span style={{ textDecoration: 'line-through', color: '#94A3B8', marginRight: 6 }}>₹1,500</span>
                  <strong style={{ color: '#16A34A' }}>FREE</strong>
                </span>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid #CBD5E1', margin: '4px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 800 }}>
                <span>Total Payable</span>
                <span>{formatINR(totalAmount)}</span>
              </div>
              {paymentMethod === 'cod' && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#0066CC', fontWeight: 700 }}>
                  <span>Payable Now (Advance) / Balance on Delivery</span>
                  <span>
                    {formatINR(advanceDue)} / {formatINR(balanceDue)}
                  </span>
                </div>
              )}
            </div>

            {/* Savings Banner */}
            <div
              style={{
                background: '#ECFDF5',
                border: '1px solid #A7F3D0',
                borderRadius: 10,
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                color: '#065F46',
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              <CheckCircle2 size={18} />
              You are saving {formatINR(discountTotal + upiDiscount + 1500)} on this AquaForce® 1400 order!
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#475569', cursor: 'pointer' }}>
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>I agree to the Terms of Use and authorize order &amp; delivery updates via mobile and email.</span>
            </label>

            {error && <div style={{ color: '#DC2626', fontSize: 13, fontWeight: 600 }}>{error}</div>}

            <button
              type="submit"
              disabled={submitting}
              style={{
                height: 52,
                borderRadius: 8,
                border: 'none',
                background: '#0066CC',
                color: '#FFFFFF',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <ShieldCheck size={18} />
              {submitting
                ? 'CONFIRMING ORDER...'
                : `CONFIRM ORDER · ${formatINR(advanceDue)}`}
            </button>
          </form>
        </main>

        <Footer />
      </div>
    </div>
  );
};
