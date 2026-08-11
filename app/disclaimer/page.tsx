import { PageShell } from '@/components/PageShell';
import Link from 'next/link';

export default function DisclaimerPage() {
  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-8">Disclaimer</h1>
        <div className="space-y-5 text-gray-300 leading-relaxed">
          <p>
            Mithila Idol is a regional digital talent platform organized to discover and promote singing talent
            from Mithila and beyond. Information on this website is for general guidance about the show,
            events, and registration.
          </p>
          <p>
            Event dates, venues, guest lists, and schedules may change. Please check this website or contact the
            team for the latest updates.
          </p>
          <p>
            Guest/artist appearances mentioned on the site are based on program association for Mithila Idol.
            Profiles and bios are informational and do not imply endorsement beyond the stated role.
          </p>
          <p>
            Organized by: <strong className="text-white">Sangeet Kala Utthan Sansthan</strong>.
          </p>
          <p>
            For queries:{' '}
            <a href="mailto:mithilaidol@gmail.com" className="text-accent hover:underline">
              mithilaidol@gmail.com
            </a>{' '}
            |{' '}
            <a href="tel:+917481020777" className="text-accent hover:underline">
              +91 7481020777
            </a>
          </p>
        </div>
        <div className="mt-12">
          <Link href="/" className="text-accent hover:underline">
            Back to Home
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
