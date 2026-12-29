import React from 'react';
import { useParams } from 'react-router-dom';
import type { UserProfile } from '../types';
import RefundPolicyPage from './RefundPolicyPage';
import CancellationPolicyPage from './CancellationPolicyPage';
import TermsOfServicePage from './TermsOfServicePage';
import PrivacyPolicyPage from './PrivacyPolicyPage';

export const PolicyPage: React.FC<{ user?: UserProfile | null; onBuyNow?: () => void }> = () => {
  const { type = 'privacy' } = useParams();

  switch (type.toLowerCase()) {
    case 'refund':
    case 'return':
      return <RefundPolicyPage />;
    case 'cancelation':
    case 'cancellation':
      return <CancellationPolicyPage />;
    case 'terms':
    case 'terms-of-service':
    case 'terms-and-conditions':
      return <TermsOfServicePage />;
    case 'privacy':
    default:
      return <PrivacyPolicyPage />;
  }
};
