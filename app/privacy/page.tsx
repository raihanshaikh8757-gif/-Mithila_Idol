import { PageShell } from '@/components/PageShell';
import Link from 'next/link';
import type { ReactNode } from 'react';

function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-8">{title}</h1>
        <div className="space-y-5 text-gray-300 leading-relaxed">{children}</div>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/register" className="text-accent hover:underline">
            Register Now
          </Link>
          <Link href="/#contact" className="text-gray-400 hover:text-white">
            Contact Us
          </Link>
          <Link href="/" className="text-gray-400 hover:text-white">
            Home
          </Link>
        </div>
      </article>
    </PageShell>
  );
}

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        Mithila Idol (“we”, “our”) respects your privacy. This policy explains how we collect and use
        information when you register or contact us through this website.
      </p>
      <h2 className="text-xl font-bold text-white pt-2">Information We Collect</h2>
      <p>
        During registration we may collect your name, father&apos;s name, age, gender, address, email,
        WhatsApp/phone numbers, payment screenshot, audition video, and related details you submit.
      </p>
      <h2 className="text-xl font-bold text-white pt-2">How We Use It</h2>
      <p>
        Your information is used to process registration, verify payment, evaluate auditions, contact
        selected participants, and run Mithila Idol operations organized by Sangeet Kala Utthan Sansthan.
      </p>
      <h2 className="text-xl font-bold text-white pt-2">Sharing</h2>
      <p>
        We do not sell your personal data. We may share details only with organizers, judges/mentors, or
        service providers needed to run the show, or if required by law.
      </p>
      <h2 className="text-xl font-bold text-white pt-2">Contact</h2>
      <p>
        For privacy questions email{' '}
        <a href="mailto:mithilaidol@gmail.com" className="text-accent hover:underline">
          mithilaidol@gmail.com
        </a>{' '}
        or call +91 7481020777.
      </p>
    </LegalLayout>
  );
}
