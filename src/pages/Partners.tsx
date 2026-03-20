import { motion } from 'framer-motion';
import { PARTNERS } from '../constants';
import { PartnerCard } from '../components/Cards';

export default function Partners() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=2000"
            alt="Partners"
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
            Our Partners
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            A network of excellence
          </motion.p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-serif mb-4">Partner Directory</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Explore our network of world-class partners, from luxury hotels to premier casino resorts.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {PARTNERS.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      </section>

      {/* Partner Showcase Section */}
      <section className="bg-primary py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4">Partner Benefits</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Our members enjoy exclusive benefits and access at our partner properties worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">VIP Check-in</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Enjoy priority check-in and dedicated concierge support at our partner hotels and resorts.
              </p>
            </div>
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Suite Upgrades</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Receive complimentary suite upgrades and VIP amenities at our partner properties.
              </p>
            </div>
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Private Access</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Enjoy exclusive access to private gaming salons, VIP lounges, and members-only events.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
