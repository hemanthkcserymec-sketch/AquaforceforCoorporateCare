import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, RefreshCw, Star, Truck } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatINR } from '../api';
import type { ProductData, UserProfile } from '../types';

interface ProductDetailPageProps {
  product: ProductData | null;
  user: UserProfile | null;
  onStartVerify: (color: 'Blue' | 'Yellow', qty: number) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, user, onStartVerify }) => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [color, setColor] = useState<'Blue' | 'Yellow'>(
    params.get('color') === 'Yellow' ? 'Yellow' : 'Blue'
  );
  const [qty, setQty] = useState<number>(Math.max(1, Number(params.get('qty')) || 1));
  const [thumbIdx, setThumbIdx] = useState(0);

  const gallery = [
    color === 'Blue' ? '/images/aquaforce-blue.png' : '/images/how-it-works-bg.png',
    '/images/why-pressure-washing.png',
    '/images/why-vacuum-cleaning.png',
    '/images/step-2-hose.png',
  ];

  const salePrice = product?.sale_price ?? 46189;
  const mrpPrice = product?.mrp ?? 62418;
  const discountPct = product?.discount_percent ?? 26;

  return (
    <div className="page-shell">
      <div className="landing-canvas">
        <Navbar solid user={user} onBuyNow={() => onStartVerify(color, qty)} />

        <main style={{ width: '100%', maxWidth: 1120, padding: '40px 24px 72px' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 14,
              fontWeight: 600,
              color: '#0066CC',
              marginBottom: 24,
            }}
          >
            <ArrowLeft size={16} /> Back to Corporate &amp; Facility Care
          </Link>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: 40,
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: 16,
              padding: 28,
              boxShadow: '0 8px 30px rgba(15, 23, 42, 0.05)',
            }}
          >
            {/* Gallery */}
            <div>
              <div
                style={{
                  height: 410,
                  borderRadius: 12,
                  background:
                    thumbIdx === 0 && color === 'Blue'
                      ? 'radial-gradient(circle, #F2F7FF 0%, #D1E8FA 65%, #A6D1F0 100%)'
                      : '#0F1729',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={gallery[thumbIdx]}
                  alt="AquaForce 1400"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: thumbIdx === 0 && color === 'Blue' ? 'contain' : 'cover',
                    padding: thumbIdx === 0 && color === 'Blue' ? 20 : 0,
                  }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 14 }}>
                {gallery.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setThumbIdx(i)}
                    style={{
                      height: 82,
                      padding: 0,
                      borderRadius: 8,
                      overflow: 'hidden',
                      border: thumbIdx === i ? '2px solid #0066CC' : '1px solid #CBD5E1',
                      background: '#FFFFFF',
                    }}
                  >
                    <img src={src} alt={`Thumbnail ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, margin: '0 0 8px' }}>
                  AquaForce® 1400
                </h1>
                <p style={{ margin: 0, color: '#475569', fontSize: 15, lineHeight: 1.6 }}>
                  The AMEC AquaForce® 1400 is a powerful, battery-powered portable pressure washer &amp; vacuum kit. No cables, no power sockets, no fixed setup needed.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
                  <div style={{ display: 'flex', gap: 2, color: '#F59E0B' }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} size={15} fill="#F59E0B" />
                    ))}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>
                    {product?.rating ?? 4.8} ({product?.review_count ?? 215} Reviews)
                  </span>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', padding: '16px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800 }}>
                    {formatINR(salePrice * qty)}
                  </span>
                  <span style={{ fontSize: 18, color: '#94A3B8', textDecoration: 'line-through' }}>
                    {formatINR(mrpPrice * qty)}
                  </span>
                  <span
                    style={{
                      background: '#E52626',
                      color: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 4,
                    }}
                  >
                    {discountPct}% OFF
                  </span>
                </div>
                <div style={{ marginTop: 8, fontSize: 13, color: '#0F766E', fontWeight: 700 }}>
                  Save {formatINR((mrpPrice - salePrice) * qty)} · Carry bag included · Delivery Fee:{' '}
                  <span style={{ textDecoration: 'line-through', color: '#94A3B8', fontWeight: 400 }}>₹1,500</span>{' '}
                  <span style={{ color: '#16A34A' }}>FREE Delivery</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Color: {color}</div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {(['Blue', 'Yellow'] as const).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setColor(c)}
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 8,
                          border: color === c ? '2px solid #0F1729' : '1px solid #CBD5E1',
                          background: c === 'Blue' ? '#0066CC' : '#EAB308',
                          color: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {color === c && <Check size={16} />}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Quantity</div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      border: '1px solid #CBD5E1',
                      borderRadius: 8,
                      height: 44,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      style={{ width: 42, height: '100%', border: 'none', background: 'transparent' }}
                    >
                      <Minus size={16} />
                    </button>
                    <span style={{ width: 40, textAlign: 'center', fontWeight: 700 }}>{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(Math.min(25, qty + 1))}
                      style={{ width: 42, height: '100%', border: 'none', background: 'transparent' }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 16, fontSize: 13, color: '#334155' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Truck size={15} color="#0066CC" /> Free Delivery
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <RefreshCw size={15} color="#0066CC" /> Deliver within 4-6 Days
                </span>
              </div>

              <div style={{ background: '#F8FAFC', borderRadius: 10, padding: 16, border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>What&apos;s In The Box</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 14px', fontSize: 13, color: '#475569' }}>
                  {(product?.whatsInTheBox ?? []).map((b) => (
                    <div key={b}>— {b}</div>
                  ))}
                </div>
              </div>

              <div style={{ background: '#F8FAFC', borderRadius: 10, padding: 16, border: '1px solid #E2E8F0' }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>Technical Specifications</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                  {(product?.specs ?? []).map((s) => (
                    <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>{s.label}</span>
                      <strong>{s.value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button
                  type="button"
                  onClick={() => {
                    if (user) {
                      navigate(`/checkout?color=${color}&qty=${qty}`);
                    } else {
                      onStartVerify(color, qty);
                    }
                  }}
                  style={{
                    flex: 1,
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
                  BUY NOW →
                </button>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};
