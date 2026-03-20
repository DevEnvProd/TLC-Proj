import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trophy, Star, Shield, Globe, Clock } from 'lucide-react';

export default function PlatinumPartner() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=2000"
            alt="Platinum Casino"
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
            Platinum Casino
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            The pinnacle of high-stakes gaming
          </motion.p>
        </div>
      </section>

      {/* Partner Details */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Exclusive Member Benefits</h2>
            <p className="text-gray-500 text-lg mb-12 font-light leading-relaxed">
              As our primary casino partner, Platinum Casino offers The Luxe Concierge members unparalleled access and benefits.
            </p>
            <ul className="space-y-8 mb-12">
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-gold flex-shrink-0">
                  <Star size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-2">Exclusive VIP Lounge Access</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Enjoy total privacy and bespoke service in the Platinum Lounge, a members-only gaming suite.
                  </p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-gold flex-shrink-0">
                  <Shield size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-2">Private Gaming Rooms</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Access private gaming salons with dedicated hosts and high-stakes tables.
                  </p>
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-gold flex-shrink-0">
                  <Trophy size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-2">Suite Upgrades</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Receive complimentary suite upgrades and VIP amenities at Platinum Casino.
                  </p>
                </div>
              </li>
            </ul>
            <Link
              to="/book/gaming-platinum-casino"
              className="inline-block px-12 py-6 bg-charcoal text-white text-xs uppercase tracking-[0.3em] hover:bg-gold transition-all duration-500"
            >
              Book Now
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=800"
                alt="Casino Interior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden mt-12">
              <img
                src="https://images.unsplash.com/photo-1546412414-e1885261bb9b?auto=format&fit=crop&q=80&w=800"
                alt="Casino Lounge"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-8 italic">Platinum Experience</h2>
          <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Our flagship gaming experience at Platinum Casino. Enjoy total privacy, bespoke catering, and high-stakes gaming in a suite designed for the elite.
          </p>
          <Link
            to="/book/gaming-platinum-casino"
            className="inline-block px-12 py-6 bg-gold text-white text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-gold transition-all duration-500"
          >
            Book Platinum Experience
          </Link>
        </div>
      </section>
    </div>
  );
}
