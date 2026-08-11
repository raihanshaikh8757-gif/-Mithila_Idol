import { PageShell } from '@/components/PageShell';
import Link from 'next/link';

export default function RefundPage() {
  return (
    <PageShell>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-8">
          Refund & Cancellation Policy
        </h1>
        <div className="space-y-5 text-gray-300 leading-relaxed">
          <p>
            The Mithila Idol registration / participation fee is <strong className="text-white">₹250</strong>.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Non-Refundable Fee</h2>
          <p>
            The registration fee is a non-refundable participation fee that goes towards administrative costs
            and platform maintenance. Once paid and registration is submitted, refunds are generally not provided.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Cancellations</h2>
          <p>
            If an event date or venue changes, updates will be shared on this website or via the contact details
            you provided. Fee remains applicable for alternate slots when offered by organizers.
          </p>
          <h2 className="text-xl font-bold text-white pt-2">Payment Issues</h2>
          <p>
            If payment succeeded but registration failed due to a technical issue, contact us with your payment
            screenshot and details. Our team will help complete or verify your registration.
          </p>
          <p>
            Email:{' '}
            <a href="mailto:mithilaidol@gmail.com" className="text-accent hover:underline">
              mithilaidol@gmail.com
            </a>
            <br />
            Phone / WhatsApp:{' '}
            <a href="tel:+917481020777" className="text-accent hover:underline">
              +91 7481020777
            </a>
          </p>
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/register" className="text-accent hover:underline">
            Register Now
          </Link>
          <Link href="/#faq" className="text-gray-400 hover:text-white">
            FAQ
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
