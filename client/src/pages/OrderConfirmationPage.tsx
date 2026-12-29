import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Package, Printer, ShieldCheck } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { api, formatINR } from '../api';
import type { OrderItem, UserProfile } from '../types';

interface OrderConfirmationPageProps {
  user: UserProfile | null;
  onBuyNow: () => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ user, onBuyNow }) => {
  const { orderNumber } = useParams();
  const [order, setOrder] = useState<OrderItem | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!orderNumber) return;
    api
      .getOrder(orderNumber)
      .then((res) => setOrder(res.order))
      .catch((err) => setError(err instanceof Error ? err.message : 'Order not found'));
  }, [orderNumber]);

  return (
    <div className="page-shell" style={{ background: '#F8FAFC' }}>
      <div className="landing-canvas" style={{ background: '#F8FAFC' }}>
        <Navbar solid user={user} onBuyNow={onBuyNow} />

        <main style={{ width: '100%', maxWidth: 740, padding: '40px 20px 72px' }}>
          {error ? (
            <div style={{ background: '#FFFFFF', padding: 32, borderRadius: 16, textAlign: 'center' }}>
              <h2>{error}</h2>
              <Link to="/" style={{ color: '#0066CC', fontWeight: 700 }}>
                Return Home
              </Link>
            </div>
          ) : !order ? (
            <div style={{ background: '#FFFFFF', padding: 40, borderRadius: 16, textAlign: 'center' }}>
              Loading order confirmation...
            </div>
          ) : (
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: 16,
                padding: 36,
                boxShadow: '0 10px 36px rgba(15, 23, 42, 0.06)',
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    background: '#ECFDF5',
                    margin: '0 auto 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#16A34A',
                  }}
                >
                  <CheckCircle2 size={38} />
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#16A34A', letterSpacing: '0.06em' }}>
                  {order.status.toUpperCase()}
                </div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, margin: '6px 0 8px' }}>
                  Thank You, {order.customer_name}!
                </h1>
                <p style={{ margin: 0, color: '#475569', fontSize: 15 }}>
                  Order <strong>{order.order_number}</strong> is confirmed. Estimated delivery within 4-6 business days.
                </p>
              </div>

              <div
                style={{
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: 12,
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  fontSize: 14,
                  marginBottom: 24,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Item</span>
                  <strong>
                    AquaForce® 1400 ({order.color}) × {order.quantity}
                  </strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Payment Method</span>
                  <strong style={{ textTransform: 'uppercase' }}>
                    {order.payment_method}
                    {order.emi_months ? ` (${order.emi_months} mo)` : ''}
                  </strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Total Amount</span>
                  <strong>{formatINR(order.total_amount)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Paid / Balance Due on Delivery</span>
                  <strong>
                    {formatINR(order.advance_paid)} / {formatINR(order.balance_due)}
                  </strong>
                </div>
                {order.gstin && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748B' }}>GSTIN</span>
                    <strong>{order.gstin}</strong>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
                  <span style={{ color: '#64748B' }}>Delivery Address</span>
                  <strong style={{ textAlign: 'right' }}>
                    {order.address_line}, {order.city}, {order.state} - {order.pincode}
                  </strong>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link
                  to="/account"
                  style={{
                    flex: 1,
                    minWidth: 180,
                    height: 46,
                    borderRadius: 8,
                    background: '#0066CC',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: 12,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  <Package size={16} /> VIEW IN MY ACCOUNT
                </Link>
                <button
                  type="button"
                  onClick={() => window.print()}
                  style={{
                    height: 46,
                    padding: '0 20px',
                    borderRadius: 8,
                    border: '1px solid #CBD5E1',
                    background: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: 13,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Printer size={16} /> Print Invoice
                </button>
                <Link
                  to="/"
                  style={{
                    height: 46,
                    padding: '0 20px',
                    borderRadius: 8,
                    border: '1px solid #CBD5E1',
                    background: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: 13,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <ShieldCheck size={16} /> Back to Home
                </Link>
              </div>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
};
