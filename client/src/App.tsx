import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { api, getAuthToken } from './api';
import { FlowModals, type ActiveModalType } from './components/FlowModals';
import { OrderModalProvider, useOrderModal } from './context/OrderModalContext';
import { LandingPage } from './pages/LandingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import AccountPage from './pages/AccountPage';
import ThankYouPage from './pages/ThankYouPage';
import InquiryFormPage from './pages/InquiryFormPage';
import InquiryThankYouPage from './pages/InquiryThankYouPage';
import CommercialInvoicePage from './pages/CommercialInvoicePage';
import { PolicyPage } from './pages/PolicyPage';
import RefundPolicyPage from './pages/RefundPolicyPage';
import CancellationPolicyPage from './pages/CancellationPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import type { ProductData, ReviewItem, UserProfile } from './types';

const AppRoutes: React.FC = () => {
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductData | null>(null);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [selectedColor, setSelectedColor] = useState<'Blue' | 'Yellow'>('Yellow');
  const [quantity, setQuantity] = useState<number>(1);
  const { openModal } = useOrderModal();

  useEffect(() => {
    api.getProduct().then((res) => setProduct(res.product)).catch(() => {});
    api.getReviews().then((res) => setReviews(res.reviews)).catch(() => {});
    if (getAuthToken()) {
      api.getAccount().then((res) => setUser(res.user)).catch(() => {});
    }
  }, []);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              product={product}
              reviews={reviews}
              user={user}
              onBuyNow={openModal}
              onInquireNow={() => navigate('/inquiryform')}
            />
          }
        />
        <Route
          path="/inquiryform"
          element={<InquiryFormPage />}
        />
        <Route
          path="/inquiryform/thank-you"
          element={<InquiryThankYouPage />}
        />
        <Route
          path="/product"
          element={
            <ProductDetailPage
              product={product}
              user={user}
              onStartVerify={() => openModal()}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              product={product}
              user={user}
              onBuyNow={openModal}
            />
          }
        />
        <Route
          path="/thank-you"
          element={<ThankYouPage />}
        />
        <Route
          path="/invoices/*"
          element={<CommercialInvoicePage />}
        />
        <Route
          path="/order/:orderNumber"
          element={
            <OrderConfirmationPage
              user={user}
              onBuyNow={openModal}
            />
          }
        />
        <Route
          path="/account"
          element={<AccountPage />}
        />
        <Route
          path="/refund-policy"
          element={<RefundPolicyPage />}
        />
        <Route
          path="/cancellation-policy"
          element={<CancellationPolicyPage />}
        />
        <Route
          path="/cancelation-policy"
          element={<CancellationPolicyPage />}
        />
        <Route
          path="/terms-of-service"
          element={<TermsOfServicePage />}
        />
        <Route
          path="/terms-and-conditions"
          element={<TermsOfServicePage />}
        />
        <Route
          path="/privacy-policy"
          element={<PrivacyPolicyPage />}
        />
        <Route
          path="/policies/:type"
          element={<PolicyPage user={user} onBuyNow={openModal} />}
        />
      </Routes>

      <FlowModals
        activeModal={activeModal}
        setActiveModal={setActiveModal}
        product={product}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        quantity={quantity}
        setQuantity={setQuantity}
        onAuthSuccess={(u) => setUser(u)}
      />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <OrderModalProvider>
        <AppRoutes />
      </OrderModalProvider>
    </BrowserRouter>
  );
};
