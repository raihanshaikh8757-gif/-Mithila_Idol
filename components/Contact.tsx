'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Contact Info */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-6"
            >
              Get in Touch
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 mb-12 text-lg"
            >
              Have questions about the auditions or want to partner with us? Reach out to our team.
            </motion.p>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-accent shrink-0 border border-white/10">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Office Address</h4>
                  <p className="text-gray-400 leading-relaxed">
                    Shankar Nivas, near Pokhar, Int Chimni Road,<br />
                    Vishwakarma Mandir, Mohna, Jhanjharpur,<br />
                    Madhubani, Bihar - 847404
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-accent shrink-0 border border-white/10">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Phone</h4>
                  <a href="tel:+917481020777" className="text-gray-400 hover:text-accent transition-colors">
                    +91 7481020777
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-accent shrink-0 border border-white/10">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Email</h4>
                  <a href="mailto:mithilaidol@gmail.com" className="text-gray-400 hover:text-accent transition-colors">
                    mithilaidol@gmail.com
                  </a>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
            >
              <a href="tel:+917481020777" className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto">
                <Phone className="w-4 h-4" /> Call Now
              </a>
              <a href="https://wa.me/917481020777" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] font-medium hover:bg-[#25D366]/20 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto">
                <MessageSquare className="w-4 h-4" /> WhatsApp
              </a>
              <a href="mailto:mithilaidol@gmail.com" className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto">
                <Mail className="w-4 h-4" /> Email Us
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full h-[280px] sm:h-[400px] md:h-[500px] bg-bg-charcoal rounded-2xl border border-white/5 overflow-hidden relative"
          >
            <iframe
              title="Mithila Idol Office Location - Jhanjharpur"
              src="https://www.google.com/maps?q=Shankar+Nivas+near+Pokhar+Int+Chimni+Road+Vishwakarma+Mandir+Mohna+Jhanjharpur+Madhubani+Bihar+847404&output=embed"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
