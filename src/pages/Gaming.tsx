import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Shield, Globe, Clock, Trophy } from 'lucide-react';
import { PARTNERS } from '../constants';

const GAMING_EXPERIENCES = [
  {
    title: 'Private Gaming Salons',
    location: 'Macau, Singapore, Genting',
    description: 'Exclusive access to private gaming suites with dedicated hosts and high-stakes tables.',
    image: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'High Roller Reservations',
    location: 'Global',
    description: 'Priority table reservations and credit line management at the world\'s premier casinos.',
    image: 'https://images.unsplash.com/photo-1546412414-e1885261bb9b?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Exclusive Tournaments',
    location: 'Invitation Only',
    description: 'Direct invitations to high-stakes poker and baccarat tournaments worldwide.',
    image: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Gaming() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=2000"
            alt="Casino"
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
            VIP Gaming
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            The ultimate high-stakes experience
          </motion.p>
        </div>
      </section>

      {/* Experiences Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {GAMING_EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="aspect-[4/3] overflow-hidden mb-8">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-gold mb-2">{exp.location}</p>
              <h3 className="text-3xl font-serif mb-4">{exp.title}</h3>
              <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                {exp.description}
              </p>
              <Link
                to={`/book/gaming-${exp.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-block px-10 py-4 border border-charcoal text-xs uppercase tracking-[0.2em] hover:bg-charcoal hover:text-white transition-all duration-300"
              >
                Inquire Now
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Platinum Lounge Spotlight */}
      <section className="bg-charcoal py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
          <img
            src="https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80&w=1200"
            alt="Platinum Lounge"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-xl">
            <Trophy className="text-gold mb-8" size={40} />
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">Platinum Lounge: Members-only Gaming Suite</h2>
            <p className="text-gray-400 text-lg mb-10 font-light leading-relaxed">
              Our flagship gaming experience at Platinum Casino. Enjoy total privacy, bespoke catering, and high-stakes gaming in a suite designed for the elite.
            </p>
            <Link
              to="/partners/platinum"
              className="inline-block px-12 py-6 bg-gold text-white text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-gold transition-all duration-500"
            >
              Book Platinum Experience
            </Link>
          </div>
        </div>
      </section>

      {/* Casino Partners */}
      <section className="py-32 px-6 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4">Our Casino Partners</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We partner with the world's most prestigious casino resorts to provide our members with unparalleled access and benefits.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {PARTNERS.map((partner) => (
              <div key={partner.id} className="bg-white p-10 border border-primary text-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="w-20 h-20 rounded-full mx-auto mb-6 object-cover"
                  referrerPolicy="no-referrer"
                />
                <h4 className="text-xl font-serif mb-4">{partner.name}</h4>
                <Link to={partner.path} className="text-[10px] uppercase tracking-widest text-gold hover:text-charcoal transition-colors">
                  Partner Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
