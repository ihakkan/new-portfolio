'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useKonamiCode } from '@/hooks/use-konami-code';
import IntroLoader from '@/components/intro-loader';
import Header from '@/components/header';
import Footer from '@/components/footer';
import CommandPalette from '@/components/command-palette';
import BackgroundGrid from '@/components/background-grid';

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useKonamiCode(() => {
    router.push('/meme-mode');
  });

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem('hasLoaded');
    if (hasLoaded) {
      setLoading(false);
    }
  }, []);

  const handleLoadingComplete = () => {
    setLoading(false);
    sessionStorage.setItem('hasLoaded', 'true');
  };

  return (
    <>
      {loading && <IntroLoader onComplete={handleLoadingComplete} />}
      {!loading && (
        <>
          <BackgroundGrid />
          <Header />
          <CommandPalette />
          <div className="relative z-10">{children}</div>
          <Footer />
        </>
      )}
    </>
  );
}
