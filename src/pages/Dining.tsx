import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Utensils, Star, Shield, Globe, Clock } from 'lucide-react';

const DINING_EXPERIENCES = [
  {
    title: 'Michelin-star Reservations',
    location: 'Global',
    description: 'Priority access to the world\'s most sought-after Michelin-star restaurants.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Private Chef Experiences',
    location: 'In-Villa / In-Suite',
    description: 'Bespoke menus prepared by world-class chefs in the privacy of your villa or suite.',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Chef\'s Table Bookings',
    location: 'Exclusive Access',
    description: 'Behind-the-scenes access to the kitchen and a curated tasting menu with the head chef.',
    image: 'https://images.unsplash.com/photo-1550966841-3ee5ad60d0d8?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Dining() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000"
            alt="Fine Dining"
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
            Fine Dining
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            A symphony for the senses
          </motion.p>
        </div>
      </section>

      {/* Experiences Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {DINING_EXPERIENCES.map((exp, idx) => (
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
                to={`/book/dining-${exp.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-block px-10 py-4 border border-charcoal text-xs uppercase tracking-[0.2em] hover:bg-charcoal hover:text-white transition-all duration-300"
              >
                Inquire Now
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Casino Partner Restaurants */}
      <section className="bg-primary py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Utensils className="text-gold mx-auto mb-8" size={40} />
          <h2 className="text-3xl md:text-4xl font-serif mb-6 italic">Casino Resort Dining</h2>
          <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Enjoy priority reservations and exclusive chef's table access at Michelin-star restaurants located within our partner casino resorts.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Marina Bay Sands</h4>
              <p className="text-sm text-gray-500 uppercase tracking-widest">Waku Ghin | CUT by Wolfgang Puck</p>
            </div>
            <div className="bg-white p-10 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">The Venetian Macau</h4>
              <p className="text-sm text-gray-500 uppercase tracking-widest">The Golden Peacock | Portofino</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
