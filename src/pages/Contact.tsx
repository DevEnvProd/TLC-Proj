import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Star } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&q=80&w=2000"
            alt="Contact"
            className="w-full h-full object-cover brightness-[0.5]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            We are always at your service
          </motion.p>
        </div>
      </section>

      {/* Contact Details */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 italic">Get in Touch</h2>
            <p className="text-gray-500 text-lg mb-12 font-light leading-relaxed">
              Our dedicated concierge team is available 24/7 to manage your every need. Please contact us via phone, email, or by visiting our office.
            </p>
            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-gold flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-semibold mb-2">Phone</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">+1 (555) 000-0000</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-gold flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-semibold mb-2">Email</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">concierge@theluxeconceirge.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-gold flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-semibold mb-2">Office</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">123 Luxury Lane, Monaco</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-primary p-12 md:p-20 shadow-2xl">
            <h3 className="text-3xl font-serif mb-8 text-center tracking-wide">Inquiry Form</h3>
            <form className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white border-none p-5 text-sm focus:ring-1 focus:ring-gold outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full bg-white border-none p-5 text-sm focus:ring-1 focus:ring-gold outline-none"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Message</label>
                <textarea
                  rows={6}
                  className="w-full bg-white border-none p-5 text-sm focus:ring-1 focus:ring-gold outline-none resize-none"
                  placeholder="Please describe your specific needs, preferences, or any special requests..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-6 bg-charcoal text-white text-xs uppercase tracking-[0.3em] hover:bg-gold transition-colors duration-300"
              >
                Send Message
              </motion.button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
