import React from 'react';
import GigHeader from './gig/GigHeader';
import { useOrderModal } from '../context/OrderModalContext';
import type { UserProfile } from '../types';

interface NavbarProps {
  solid?: boolean;
  user?: UserProfile | null;
  onBuyNow?: () => void;
  onInquireNow?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ solid = false, onBuyNow, onInquireNow }) => {
  const { openModal } = useOrderModal();
  return <GigHeader solid={solid} onBuyNow={onBuyNow ?? openModal} onInquireNow={onInquireNow} />;
};
