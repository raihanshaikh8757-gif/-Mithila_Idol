'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Who can participate?",
    answer: "Anyone with a passion for singing can participate. We welcome talents from all age groups, especially from the Mithila region and surrounding areas."
  },
  {
    question: "What is the registration fee?",
    answer: "The registration fee is ₹250. This is a non-refundable participation fee that goes towards administrative costs and platform maintenance."
  },
  {
    question: "How do I register?",
    answer: "Click on the 'Register Now' button, pay the ₹250 fee via the provided QR code, take a screenshot of the successful payment, and fill out the online registration form including your payment screenshot and audition video."
  },
  {
    question: "What type of audition video should I upload?",
    answer: "You should upload a clear video of yourself singing. The performance duration should be between 90 seconds and 3 minutes. Please ensure the video has clear audio and good lighting without any heavy vocal processing or autotune."
  },
  {
    question: "What is the maximum video size?",
    answer: "The maximum allowed file size for the audition video is 20 MB."
  },
  {
    question: "How will selected participants be contacted?",
    answer: "Our team will contact the selected participants via the Phone/WhatsApp number or Email address provided during registration."
  },
  {
    question: "What documents are required?",
    answer: "You will need a valid identity proof such as Aadhaar Card, Citizenship Card, Passport, or any other government-issued ID."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-bg-charcoal">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400"
          >
            Everything you need to know about participating in Mithila Idol.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-bg-dark border border-white/5 rounded-xl overflow-hidden"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between focus:outline-none hover:bg-white/5 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-left text-white text-lg">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-accent transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-400">
                      <div className="w-full h-[1px] bg-white/5 mb-4" />
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
