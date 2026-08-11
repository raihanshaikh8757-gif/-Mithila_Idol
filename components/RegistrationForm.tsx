'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { QrCode, UploadCloud, CheckCircle } from 'lucide-react';

const inputClass =
  'w-full bg-bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent';

export function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentFile, setPaymentFile] = useState<File | null>(null);
  const [auditionFile, setAuditionFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    fatherFirstName: '',
    fatherLastName: '',
    age: '',
    gender: '',
    address: '',
    whatsapp: '',
    altPhone: '',
    email: '',
    previousContract: 'No',
    contractDetails: '',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-bg-charcoal border border-white/10 rounded-2xl p-8 sm:p-12 text-center shadow-2xl"
      >
        <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-heading font-bold text-white mb-4">
          Registration Submitted Successfully!
        </h2>
        <p className="font-hindi text-xl text-gray-300 mb-2">
          आपका registration successfully submit हो गया है.
        </p>
        <p className="font-hindi text-lg text-gray-400 mb-8">
          हमारी team आपको call/message के माध्यम से आगे की जानकारी उपलब्ध कराएगी.
        </p>
        <button
          onClick={() => (window.location.href = '/')}
          className="px-8 py-3 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors"
        >
          Return to Home
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-bg-charcoal border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
      <div className="p-4 sm:p-6 md:p-10">
        <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-12">
          {/* Personal Details */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-2xl font-heading font-bold text-white">Personal Details</h3>
              <p className="text-sm text-gray-400 mt-1">अपनी basic जानकारी भरें</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Father&apos;s First Name *
                </label>
                <input
                  type="text"
                  name="fatherFirstName"
                  required
                  value={formData.fatherFirstName}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Father&apos;s Last Name *
                </label>
                <input
                  type="text"
                  name="fatherLastName"
                  required
                  value={formData.fatherLastName}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Age *</label>
                <input
                  type="number"
                  name="age"
                  required
                  value={formData.age}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Gender *</label>
                <select
                  name="gender"
                  required
                  value={formData.gender}
                  onChange={handleInputChange}
                  className={inputClass}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </section>

          {/* Contact Details */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-2xl font-heading font-bold text-white">Contact Details</h3>
              <p className="text-sm text-gray-400 mt-1">हम आपको कैसे contact करें</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    WhatsApp Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    required
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Alternative Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="altPhone"
                    value={formData.altPhone}
                    onChange={handleInputChange}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Address *</label>
                <textarea
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={3}
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Music Experience */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-2xl font-heading font-bold text-white">Music & Experience</h3>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Are you currently under contract with any Reality Show / Production House? *
                </label>
                <select
                  name="previousContract"
                  required
                  value={formData.previousContract}
                  onChange={handleInputChange}
                  className={inputClass}
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>

              {formData.previousContract === 'Yes' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="overflow-hidden"
                >
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Please provide details of your contract
                  </label>
                  <textarea
                    name="contractDetails"
                    value={formData.contractDetails}
                    onChange={handleInputChange}
                    rows={3}
                    className={inputClass}
                  />
                </motion.div>
              )}

              <div className="p-4 rounded-lg border border-accent/20 bg-accent/5">
                <p className="text-sm text-gray-300">
                  <strong>Note:</strong> You will be required to provide a valid identity proof
                  (Aadhaar Card / Citizenship Card / Passport) if selected for the next round.
                </p>
              </div>
            </div>
          </section>

          {/* Payment */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-2xl font-heading font-bold text-white">Payment Verification</h3>
              <p className="text-accent font-medium mt-1">Participation Fee: ₹250</p>
            </div>

            <div className="bg-bg-dark border border-white/10 p-6 sm:p-8 rounded-xl max-w-sm mx-auto text-center">
              <div className="bg-white p-4 rounded-xl inline-block mb-4">
                <QrCode className="w-40 h-40 sm:w-48 sm:h-48 text-gray-900" />
              </div>
              <p className="font-hindi text-gray-300 mb-2">
                पहले Payment करें, फिर Registration Form submit करें.
              </p>
              <p className="text-sm text-gray-400">Scan to pay ₹250 via UPI</p>
            </div>

            <div className="max-w-md mx-auto">
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Upload Payment Screenshot *
              </label>
              <label className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-accent transition-colors cursor-pointer group bg-bg-dark block">
                <UploadCloud className="w-10 h-10 text-gray-500 group-hover:text-accent mx-auto mb-3 transition-colors" />
                <p className="text-gray-300 font-medium mb-1">
                  {paymentFile ? paymentFile.name : 'Click to upload screenshot'}
                </p>
                <p className="text-xs text-gray-500">JPG, PNG, PDF up to 5MB</p>
                <input
                  type="file"
                  required
                  className="sr-only"
                  accept="image/*,.pdf"
                  onChange={(e) => setPaymentFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
          </section>

          {/* Audition Video */}
          <section className="space-y-6">
            <div className="border-b border-white/10 pb-3">
              <h3 className="text-2xl font-heading font-bold text-white">Audition Video</h3>
              <p className="text-sm text-gray-400 mt-1 max-w-lg">
                Clear audio aur good lighting rakhein. Recommended: 90 seconds to 3 minutes.
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Upload Audition Video *
              </label>
              <label className="border-2 border-dashed border-white/20 rounded-xl p-10 text-center hover:border-accent transition-colors cursor-pointer group bg-bg-dark block">
                <UploadCloud className="w-12 h-12 text-gray-500 group-hover:text-accent mx-auto mb-4 transition-colors" />
                <p className="text-gray-300 font-medium mb-2 text-lg">
                  {auditionFile ? auditionFile.name : 'Click to select video'}
                </p>
                <p className="text-sm text-accent mb-1">Maximum file size: 20 MB</p>
                <p className="text-xs text-gray-500">MP4, MOV, AVI formats supported</p>
                <input
                  type="file"
                  required
                  className="sr-only"
                  accept="video/*"
                  onChange={(e) => setAuditionFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>

            <div className="p-4 bg-bg-dark border border-white/10 rounded-lg max-w-md mx-auto flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 shrink-0 accent-accent"
              />
              <label htmlFor="terms" className="text-sm text-gray-400 leading-relaxed">
                I confirm that the details provided are true to my knowledge and I agree to the{' '}
                <a href="/terms" className="text-accent hover:underline">
                  Terms & Conditions
                </a>{' '}
                of Mithila Idol.
              </label>
            </div>
          </section>

          {/* Submit */}
          <div className="pt-2 border-t border-white/10 flex justify-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-12 py-3.5 rounded-full bg-gradient-to-r from-primary to-accent text-white font-bold hover:shadow-[0_0_20px_rgba(217,70,239,0.5)] transition-all disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
