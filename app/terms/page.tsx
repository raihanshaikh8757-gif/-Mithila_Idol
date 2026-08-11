import { PageShell } from '@/components/PageShell';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-8">Terms of Use</h1>
        <div className="space-y-5 text-gray-300 leading-relaxed">
          <p>
            By using the Mithila Idol website and registering for the show, you agree to these Terms of Use.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Eligibility & Participation</h2>
          <p>
            Anyone with a passion for singing may participate, subject to the rules shared during registration
            and auditions. You confirm that details and media you upload are true and owned by you, or that you
            have rights to submit them.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Registration Fee</h2>
          <p>
            The participation fee is ₹250. Submit a valid payment screenshot with your form. Fee rules are also
            described in the Refund & Cancellation Policy.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Audition Material</h2>
          <p>
            Videos should be 90 seconds to 3 minutes with clear audio and lighting. Maximum video size is 20 MB.
            Organizers may use submitted content for evaluation and promotional purposes related to Mithila Idol.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Selection</h2>
          <p>
            Selection decisions by judges/organizers are final. Shortlisted participants will be contacted using
            the phone/WhatsApp/email provided in the form.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Identity Proof</h2>
          <p>
            Selected participants may be asked for Aadhaar, Citizenship Card, Passport, or other government ID.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/register" className="text-accent hover:underline">
            Register Now
          </Link>
          <Link href="/refund" className="text-gray-400 hover:text-white">
            Refund Policy
          </Link>
          <Link href="/" className="text-gray-400 hover:text-white">
            Home
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
