'use client';

import { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith('/studio');
  const isGallery = pathname?.startsWith('/studio/gallery');

  if (isGallery) {
    return <>{children}</>;
  }

  if (isStudio) {
    return (
      <>
        <Suspense fallback={null}><Header /></Suspense>
        <main className="min-h-screen pt-44 md:pt-56 scroll-mt-44 md:scroll-mt-56">
          {children}
        </main>
      </>
    );
  }

  return (
    <>
      <Suspense fallback={null}><Header /></Suspense>
      <main className="min-h-screen pt-44 md:pt-56 scroll-mt-44 md:scroll-mt-56">
        {children}
      </main>
      <Footer />
    </>
  );
}
