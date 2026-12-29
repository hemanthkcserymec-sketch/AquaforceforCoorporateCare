import React from 'react';
import GigFooter from './gig/GigFooter';

interface FooterProps {
  stickyReveal?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ stickyReveal = false }) => {
  return <GigFooter stickyReveal={stickyReveal} />;
};
