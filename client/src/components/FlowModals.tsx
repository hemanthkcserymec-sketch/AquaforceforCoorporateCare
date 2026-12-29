import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { api, formatINR, setAuthToken } from '../api';
import type { InquiryItem, ProductData, UserProfile } from '../types';

export type ActiveModalType = null | 'buy-now' | 'verify-mobile' | 'verify-otp' | 'inquiry' | 'inquiry-success';

interface FlowModalsProps {
  activeModal: ActiveModalType;
  setActiveModal: (m: ActiveModalType) => void;
  product: ProductData | null;
  selectedColor: 'Blue' | 'Yellow';
  setSelectedColor: (c: 'Blue' | 'Yellow') => void;
  quantity: number;
  setQuantity: (q: number) => void;
  onAuthSuccess: (user: UserProfile) => void;
}

export const FlowModals: React.FC<FlowModalsProps> = ({
  activeModal,
  setActiveModal,
  product,
  selectedColor,
  setSelectedColor,
  quantity,
  setQuantity,
  onAuthSuccess,
}) => {
  const navigate = useNavigate();

  // Product detail gallery & accordions
  const galleryImages = [
    { src: selectedColor === 'Blue' ? '/images/aquaforce-blue.png' : '/images/how-it-works-bg.png', label: 'Unit View' },
    { src: '/images/why-pressure-washing.png', label: 'Outdoor Wash' },
    { src: '/images/why-vacuum-cleaning.png', label: 'Indoor Vacuum' },
    { src: '/images/step-2-hose.png', label: 'Quick Coupler' },
  ];
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<'highlights' | 'specs' | 'box' | null>('highlights');

  // Mobile OTP state
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [otpSessionId, setOtpSessionId] = useState('');
  const [maskedPhone, setMaskedPhone] = useState('');
  const [devOtpHint, setDevOtpHint] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(0);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Inquiry form state (2224:79)
  const [inqName, setInqName] = useState('');
  const [inqCompany, setInqCompany] = useState('');
  const [inqEmail, setInqEmail] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [inqQty, setInqQty] = useState('5-10 Units');
  const [inqReqs, setInqReqs] = useState('');
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<InquiryItem | null>(null);

  useEffect(() => {
    setActiveImgIdx(0);
  }, [selectedColor, activeModal]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  if (!activeModal) return null;

  const salePrice = product?.sale_price ?? 46189;
  const mrpPrice = product?.mrp ?? 62418;
  const discountPct = product?.discount_percent ?? 26;

  const handleProceedFromProduct = () => {
    setAuthError('');
    setActiveModal('verify-mobile');
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await api.sendOtp({ name: buyerName, phone: buyerPhone });
      setOtpSessionId(res.sessionId);
      setMaskedPhone(res.maskedPhone);
      setDevOtpHint(res.devOtp);
      setOtpDigits(res.devOtp.split(''));
      setCountdown(res.expiresInSeconds);
      setActiveModal('verify-otp');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Failed to send OTP');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const otp = otpDigits.join('');
      const res = await api.verifyOtp({ sessionId: otpSessionId, otp });
      setAuthToken(res.token);
      onAuthSuccess(res.user);
      setActiveModal(null);
      navigate(`/checkout?color=${selectedColor}&qty=${quantity}`);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Invalid OTP');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setInqError('');
    setInqLoading(true);
    try {
      const res = await api.createInquiry({
        fullName: inqName,
        companyName: inqCompany,
        workEmail: inqEmail,
        phone: inqPhone,
        quantity: inqQty,
        requirements: inqReqs,
      });
      setSubmittedInquiry(res.inquiry);
      setActiveModal('inquiry-success');
    } catch (err) {
      setInqError(err instanceof Error ? err.message : 'Could not submit inquiry');
    } finally {
      setInqLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      {/* 1. BUY NOW / PRODUCT DETAIL MODAL (2224:54 + 323:180) */}
      {activeModal === 'buy-now' && (
        <div
          className="modal-card wide"
          style={{ maxHeight: '92vh', overflowY: 'auto' }}
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close">
            <X size={18} />
          </button>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            }}
          >
            {/* Left Gallery */}
            <div style={{ padding: 26, background: '#F8FAFC', borderRight: '1px solid #E2E8F0' }}>
              <div
                style={{
                  height: 360,
                  borderRadius: 12,
                  background: activeImgIdx === 0 && selectedColor === 'Blue'
                    ? 'radial-gradient(circle, #F2F7FF 0%, #D1E8FA 65%, #A6D1F0 100%)'
                    : '#0F1729',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={galleryImages[activeImgIdx].src}
                  alt={galleryImages[activeImgIdx].label}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: activeImgIdx === 0 && selectedColor === 'Blue' ? 'contain' : 'cover',
                    padding: activeImgIdx === 0 && selectedColor === 'Blue' ? 16 : 0,
                  }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 14 }}>
                {galleryImages.map((img, i) => (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => setActiveImgIdx(i)}
                    style={{
                      height: 74,
                      borderRadius: 8,
                      padding: 0,
                      overflow: 'hidden',
                      border: activeImgIdx === i ? '2px solid #0066CC' : '1px solid #CBD5E1',
                      background: '#FFFFFF',
                    }}
                  >
                    <img src={img.src} alt={img.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Details */}
            <div style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#0066CC', letterSpacing: '0.06em', marginBottom: 4 }}>
                  CORPORATE &amp; FACILITY CARE KIT
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '0 0 8px', color: '#0F1729' }}>
                  AquaForce® 1400
                </h2>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: '#475569' }}>
                  The AMEC AquaForce® 1400 is a powerful, battery-powered portable pressure washer &amp; vacuum kit. No cables, no power sockets, no fixed setup needed.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
                  <div style={{ display: 'flex', gap: 2, color: '#F59E0B' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={15} fill="#F59E0B" />
                    ))}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#0F1729' }}>
                    {product?.rating ?? 4.8} ({product?.review_count ?? 215} Reviews)
                  </span>
                </div>
              </div>

              {/* Pricing from GIG_Workers */}
              <div style={{ borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', padding: '16px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: '#0F1729' }}>
                    {formatINR(salePrice * quantity)}
                  </span>
                  <span style={{ fontSize: 17, color: '#94A3B8', textDecoration: 'line-through' }}>
                    {formatINR(mrpPrice * quantity)}
                  </span>
                  <span
                    style={{
                      background: '#E52626',
                      color: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '4px 9px',
                      borderRadius: 4,
                    }}
                  >
                    {discountPct}% OFF
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, fontSize: 13 }}>
                  <span style={{ color: '#0F766E', fontWeight: 700 }}>
                    Save {formatINR((mrpPrice - salePrice) * quantity)}
                  </span>
                  <span style={{ color: '#CBD5E1' }}>•</span>
                  <span style={{ color: '#0066CC', fontWeight: 600 }}>Carry bag included</span>
                  <span style={{ color: '#CBD5E1' }}>•</span>
                  <span style={{ color: '#16A34A', fontWeight: 600 }}>FREE Delivery</span>
                </div>
              </div>

              {/* Color + Quantity */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Color: {selectedColor}</div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {(['Blue', 'Yellow'] as const).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSelectedColor(c)}
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 8,
                          border: selectedColor === c ? '2px solid #0F1729' : '1px solid #CBD5E1',
                          background: c === 'Blue' ? '#0066CC' : '#EAB308',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFFFFF',
                        }}
                        aria-label={`Select ${c}`}
                      >
                        {selectedColor === c && <Check size={16} />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Quantity</div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      border: '1px solid #CBD5E1',
                      borderRadius: 8,
                      height: 40,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      style={{ width: 38, height: '100%', border: 'none', background: 'transparent' }}
                    >
                      <Minus size={15} />
                    </button>
                    <span style={{ width: 36, textAlign: 'center', fontWeight: 700 }}>{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.min(25, quantity + 1))}
                      style={{ width: 38, height: '100%', border: 'none', background: 'transparent' }}
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 13, color: '#334155' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Truck size={15} color="#0066CC" /> Free Delivery
                </span>
                <span style={{ color: '#CBD5E1' }}>|</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <RefreshCw size={15} color="#0066CC" /> Deliver within 4-6 Days
                </span>
              </div>

              {/* Accordions from Product Detail Layout (323:180) */}
              <div style={{ borderTop: '1px solid #E2E8F0' }}>
                {[
                  {
                    key: 'highlights' as const,
                    title: 'Product Highlights',
                    content: (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: '#475569' }}>
                        {(product?.highlights ?? []).map((h) => (
                          <div key={h.title} style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                            <strong style={{ color: '#0F1729' }}>{h.title}</strong>
                            <span style={{ textAlign: 'right' }}>{h.desc}</span>
                          </div>
                        ))}
                      </div>
                    ),
                  },
                  {
                    key: 'specs' as const,
                    title: 'Technical Specifications',
                    content: (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#475569' }}>
                        {(product?.specs ?? []).map((s) => (
                          <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span>{s.label}</span>
                            <strong style={{ color: '#0F1729' }}>{s.value}</strong>
                          </div>
                        ))}
                      </div>
                    ),
                  },
                  {
                    key: 'box' as const,
                    title: "What's In The Box",
                    content: (
                      <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: '#475569', lineHeight: 1.7 }}>
                        {(product?.whatsInTheBox ?? []).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ),
                  },
                ].map((acc) => (
                  <div key={acc.key} style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(openAccordion === acc.key ? null : acc.key)}
                      style={{
                        width: '100%',
                        padding: '12px 0',
                        border: 'none',
                        background: 'transparent',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontWeight: 700,
                        fontSize: 14,
                        color: '#0F1729',
                      }}
                    >
                      <span>{acc.title}</span>
                      {openAccordion === acc.key ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {openAccordion === acc.key && <div style={{ paddingBottom: 12 }}>{acc.content}</div>}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button
                  type="button"
                  onClick={handleProceedFromProduct}
                  style={{
                    height: 48,
                    borderRadius: 6,
                    border: 'none',
                    background: '#0066CC',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 13,
                    letterSpacing: '0.03em',
                  }}
                >
                  CONTINUE TO CHECKOUT →
                </button>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B' }}>
                  <span>1-year limited warranty • 7-day returns</span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      navigate(`/product?color=${selectedColor}&qty=${quantity}`);
                    }}
                    style={{ border: 'none', background: 'transparent', color: '#0066CC', fontWeight: 600 }}
                  >
                    Open full product page ↗
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. VERIFY MOBILE CARD (673:6) */}
      {activeModal === 'verify-mobile' && (
        <div className="modal-card" style={{ padding: 28 }} onClick={(e) => e.stopPropagation()}>
          <button type="button" className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close">
            <X size={18} />
          </button>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '0 0 6px' }}>
            Verify Mobile Number
          </h3>
          <p style={{ margin: '0 0 22px', fontSize: 14, color: '#475569' }}>
            Enter your mobile number to continue to secure checkout for {quantity} × AquaForce® 1400 ({formatINR(salePrice * quantity)}).
          </p>

          <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Full Name</label>
              <input
                required
                placeholder="Enter your full name"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                style={{
                  width: '100%',
                  height: 42,
                  padding: '0 14px',
                  borderRadius: 8,
                  border: '1px solid #CBD5E1',
                  fontSize: 14,
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Mobile Number</label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: 42,
                  borderRadius: 8,
                  border: '1px solid #CBD5E1',
                  padding: '0 14px',
                  gap: 10,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-flex',
                    flexDirection: 'column',
                    width: 22,
                    height: 15,
                    borderRadius: 2,
                    overflow: 'hidden',
                    border: '1px solid #E2E8F0',
                  }}
                >
                  <span style={{ flex: 1, background: '#FF9933' }} />
                  <span style={{ flex: 1, background: '#FFFFFF' }} />
                  <span style={{ flex: 1, background: '#138808' }} />
                </span>
                <span style={{ fontWeight: 600, fontSize: 14, color: '#0F1729' }}>+91</span>
                <input
                  required
                  type="tel"
                  maxLength={10}
                  placeholder="98765 43210"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value.replace(/\D/g, ''))}
                  style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14 }}
                />
                <Smartphone size={18} color="#64748B" />
              </div>
              <div style={{ fontSize: 12, color: '#64748B', marginTop: 6 }}>
                We&apos;ll send a 6-digit OTP to verify your corporate order.
              </div>
            </div>

            {authError && <div style={{ color: '#DC2626', fontSize: 13 }}>{authError}</div>}

            <button
              type="submit"
              disabled={authLoading}
              style={{
                height: 48,
                borderRadius: 8,
                border: 'none',
                background: '#0066CC',
                color: '#FFFFFF',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              {authLoading ? 'SENDING OTP...' : 'CONFIRM & SEND OTP'}
            </button>
          </form>
        </div>
      )}

      {/* 3. VERIFY OTP CARD (669:563) */}
      {activeModal === 'verify-otp' && (
        <div className="modal-card" style={{ padding: 28 }} onClick={(e) => e.stopPropagation()}>
          <button type="button" className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close">
            <X size={18} />
          </button>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '0 0 6px' }}>Enter 6-Digit OTP</h3>
          <p style={{ margin: '0 0 14px', fontSize: 14, color: '#475569' }}>
            Verification code sent to <strong>{maskedPhone}</strong>
          </p>

          {devOtpHint && (
            <div
              style={{
                marginBottom: 16,
                padding: '10px 12px',
                borderRadius: 8,
                background: '#EFF6FF',
                border: '1px solid #BFDBFE',
                fontSize: 13,
                color: '#1E40AF',
              }}
            >
              Test OTP auto-filled from server: <strong>{devOtpHint}</strong>
            </div>
          )}

          <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  maxLength={1}
                  inputMode="numeric"
                  value={digit}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    const next = [...otpDigits];
                    next[idx] = val;
                    setOtpDigits(next);
                  }}
                  style={{
                    height: 54,
                    textAlign: 'center',
                    fontSize: 20,
                    fontWeight: 700,
                    borderRadius: 8,
                    border: '1px solid #CBD5E1',
                  }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#64748B' }}>
              <button
                type="button"
                onClick={() => setActiveModal('verify-mobile')}
                style={{ border: 'none', background: 'transparent', color: '#0066CC', fontWeight: 600, padding: 0 }}
              >
                Change mobile number
              </button>
              <span>{countdown > 0 ? `0:${String(countdown).padStart(2, '0')}` : 'Resend available'}</span>
            </div>

            {authError && <div style={{ color: '#DC2626', fontSize: 13 }}>{authError}</div>}

            <button
              type="submit"
              disabled={authLoading}
              style={{
                height: 48,
                borderRadius: 8,
                border: 'none',
                background: '#0066CC',
                color: '#FFFFFF',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              {authLoading ? 'VERIFYING...' : 'VERIFY OTP'}
            </button>
          </form>
        </div>
      )}

      {/* 4. CORPORATE INQUIRY FORM (2224:79) */}
      {activeModal === 'inquiry' && (
        <div
          className="modal-card"
          style={{ maxWidth: 440, padding: 26, maxHeight: '92vh', overflowY: 'auto' }}
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close">
            <X size={18} />
          </button>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '0 0 6px' }}>Corporate inquiry</h3>
          <p style={{ margin: '0 0 18px', fontSize: 14, color: '#475569' }}>
            Tell us about your facility and cleaning requirements.
          </p>

          <form onSubmit={handleSubmitInquiry} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>Full name</label>
              <input
                required
                placeholder="Enter your name"
                value={inqName}
                onChange={(e) => setInqName(e.target.value)}
                style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 6, border: '1px solid #CBD5E1' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>
                Company / organization
              </label>
              <input
                required
                placeholder="Enter company name"
                value={inqCompany}
                onChange={(e) => setInqCompany(e.target.value)}
                style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 6, border: '1px solid #CBD5E1' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>Work email</label>
              <input
                required
                type="email"
                placeholder="name@company.com"
                value={inqEmail}
                onChange={(e) => setInqEmail(e.target.value)}
                style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 6, border: '1px solid #CBD5E1' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>Phone number</label>
              <input
                required
                type="tel"
                placeholder="+91 Enter mobile number"
                value={inqPhone}
                onChange={(e) => setInqPhone(e.target.value)}
                style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 6, border: '1px solid #CBD5E1' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>Quantity</label>
              <select
                value={inqQty}
                onChange={(e) => setInqQty(e.target.value)}
                style={{ width: '100%', height: 40, padding: '0 12px', borderRadius: 6, border: '1px solid #CBD5E1' }}
              >
                <option value="2-4 Units">2-4 Units</option>
                <option value="5-10 Units">5-10 Units</option>
                <option value="11-25 Units">11-25 Units</option>
                <option value="25+ Enterprise Fleet">25+ Enterprise Fleet</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 5 }}>Requirements</label>
              <textarea
                rows={3}
                placeholder="Tell us about your cleaning needs"
                value={inqReqs}
                onChange={(e) => setInqReqs(e.target.value)}
                style={{ width: '100%', padding: 12, borderRadius: 6, border: '1px solid #CBD5E1', resize: 'vertical' }}
              />
            </div>

            {inqError && <div style={{ color: '#DC2626', fontSize: 13 }}>{inqError}</div>}

            <button
              type="submit"
              disabled={inqLoading}
              style={{
                height: 44,
                borderRadius: 6,
                border: 'none',
                background: '#0066CC',
                color: '#FFFFFF',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              {inqLoading ? 'SUBMITTING...' : 'SUBMIT INQUIRY'}
            </button>
          </form>
        </div>
      )}

      {/* 5. ENQUIRY CONFIRMATION CARD (359:8) */}
      {activeModal === 'inquiry-success' && submittedInquiry && (
        <div className="modal-card medium" style={{ padding: 36, textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
          <button type="button" className="modal-close-btn" onClick={() => setActiveModal(null)} aria-label="Close">
            <X size={18} />
          </button>

          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: '50%',
              background: '#ECFDF5',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: '#16A34A',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={28} />
            </div>
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, margin: '0 0 12px', color: '#0F1729' }}>
            Enquiry Submitted Successfully!
          </h2>
          <p style={{ margin: '0 0 24px', fontSize: 15, lineHeight: 1.6, color: '#475569' }}>
            Thank you, <strong>{submittedInquiry.full_name}</strong>. Our enterprise sales team for AMEC AquaForce® 1400 has received your bulk order request (Ref: <strong>{submittedInquiry.reference_code}</strong>) and will contact you within 24 hours with wholesale tiered pricing.
          </p>

          <div
            style={{
              background: '#F8FAFC',
              border: '1px solid #E2E8F0',
              borderRadius: 12,
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              marginBottom: 24,
              textAlign: 'left',
              fontSize: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748B' }}>Company / Business</span>
              <strong>{submittedInquiry.company_name}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#64748B' }}>Required Quantity</span>
              <span
                style={{
                  background: '#EFF6FF',
                  color: '#0066CC',
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: 99,
                  fontSize: 13,
                }}
              >
                {submittedInquiry.quantity}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748B' }}>Contact Number</span>
              <strong>+91 {submittedInquiry.phone}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748B' }}>Work Email</span>
              <strong>{submittedInquiry.work_email}</strong>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveModal(null)}
            style={{
              width: 260,
              height: 46,
              borderRadius: 8,
              border: 'none',
              background: '#0066CC',
              color: '#FFFFFF',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            Continue Browsing
          </button>
        </div>
      )}
    </div>
  );
};
