import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plane, Calculator, Shield, Clock, Star } from 'lucide-react';
import QuoteCalculator from '../components/QuoteCalculator';

const FLEET = [
  {
    name: 'Light Jet',
    capacity: '4-7 Passengers',
    range: '1,500 nm',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=800',
    description: 'Ideal for short-haul trips and regional travel.',
  },
  {
    name: 'Midsize Jet',
    capacity: '7-9 Passengers',
    range: '2,800 nm',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800',
    description: 'Perfect for transcontinental flights with enhanced comfort.',
  },
  {
    name: 'Heavy Jet',
    capacity: '10-16 Passengers',
    range: '4,000 nm',
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80&w=800',
    description: 'The ultimate in long-range travel and cabin space.',
  },
  {
    name: 'VIP Airliner',
    capacity: '18-50 Passengers',
    range: '6,000 nm',
    image: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&q=80&w=800',
    description: 'A flying palace for large groups and corporate travel.',
  },
];

export default function Aviation() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=2000"
            alt="Private Jet"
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
            Private Aviation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            The sky is no longer the limit
          </motion.p>
        </div>
      </section>

      {/* Fleet Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FLEET.map((jet, idx) => (
            <motion.div
              key={jet.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <img
                  src={jet.image}
                  alt={jet.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-serif mb-2">{jet.name}</h3>
              <p className="text-xs text-gold uppercase tracking-widest mb-4">
                {jet.capacity} | {jet.range}
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                {jet.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Casino Partnership Banner */}
      <section className="bg-charcoal py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Star className="text-gold mx-auto mb-8" size={40} />
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6 italic">Exclusive Casino Packages</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto font-light">
            Book a private jet to Macau or Genting and receive an exclusive casino package including VIP lounge access and suite upgrades.
          </p>
          <Link
            to="/partners/platinum"
            className="inline-block px-10 py-4 border border-gold text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-white transition-all duration-300"
          >
            Explore Casino Partners
          </Link>
        </div>
      </section>

      {/* Quote Calculator Section */}
      <section className="py-32 px-6 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <Calculator className="mx-auto text-gold mb-6" size={32} />
            <h2 className="text-4xl font-serif mb-4">Instant Quote</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Get an immediate estimate for your next flight. Our concierge will follow up with a formal proposal.
            </p>
          </div>
          <QuoteCalculator />
        </div>
      </section>

      {/* Partners */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-12">Featured Aviation Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-serif tracking-widest">VISTAJET</span>
            <span className="text-2xl font-serif tracking-widest">NETJETS</span>
            <span className="text-2xl font-serif tracking-widest">WHEELS UP</span>
            <span className="text-2xl font-serif tracking-widest">FLEXJET</span>
          </div>
        </div>
      </section>
    </div>
  );
}
