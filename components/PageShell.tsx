import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import type { ReactNode } from 'react';

export function PageShell({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <main className={`min-h-screen bg-bg-dark text-gray-100 flex flex-col ${className}`}>
      <Navbar />
      <div className="flex-grow pt-20 sm:pt-28 pb-14 sm:pb-20">{children}</div>
      <Footer />
    </main>
  );
}
