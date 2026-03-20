import { motion } from 'framer-motion';
import { MEMBERSHIP_TIERS } from '../constants';
import { MembershipCard } from '../components/Cards';

export default function Membership() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&q=80&w=2000"
            alt="Membership"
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
            Membership
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            Join the world's most exclusive circle
          </motion.p>
        </div>
      </section>

      {/* Tiers Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-serif mb-4">Choose Your Tier</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Select the membership level that best fits your lifestyle. Each tier offers unique benefits and access.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MEMBERSHIP_TIERS.map((tier) => (
            <MembershipCard key={tier.id} tier={tier} />
          ))}
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="bg-primary py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4">Exclusive Member Benefits</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Our members enjoy a world of unparalleled luxury and bespoke service.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Priority Access</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Be the first to know about exclusive events, new services, and limited-time offers.
              </p>
            </div>
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">VIP Upgrades</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Enjoy complimentary suite upgrades, airport fast-track, and VIP check-in at our partner properties.
              </p>
            </div>
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Dedicated Concierge</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Your personal concierge is available 24/7 to manage every aspect of your lifestyle.
              </p>
            </div>
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Global Network</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Access a global network of luxury partners, from private jet fleets to Michelin-star restaurants.
              </p>
            </div>
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Exclusive Events</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Receive invitations to members-only events, from high-stakes tournaments to private yacht parties.
              </p>
            </div>
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Casino Benefits</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Enjoy exclusive casino benefits, including private gaming salon access and suite upgrades.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
