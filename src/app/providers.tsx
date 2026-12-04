"use client";

import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from '@/components/auth/AuthProvider';

interface ProvidersProps {
  children: React.ReactNode;
}

const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    // Respect the OS "reduce motion" setting for every framer-motion animation
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        {children}
      </AuthProvider>
    </MotionConfig>
  );
};

export default Providers;
