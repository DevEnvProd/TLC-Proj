import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Anchor, Star, Shield, Globe, Clock } from 'lucide-react';

const YACHTS = [
  {
    name: 'The Serenity',
    location: 'Monaco',
    length: '120ft',
    capacity: '12 Guests',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=80&w=800',
    price: 'From $15,000 / day',
    description: 'A masterpiece of design and engineering, offering unparalleled luxury on the water.',
  },
  {
    name: 'The Azure',
    location: 'Phuket',
    length: '85ft',
    capacity: '8 Guests',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800',
    price: 'From $8,000 / day',
    description: 'Perfect for exploring the hidden gems of Southeast Asia in style.',
  },
  {
    name: 'The Horizon',
    location: 'Maldives',
    length: '150ft',
    capacity: '16 Guests',
    image: 'https://images.unsplash.com/photo-1506929197327-fb8770b39bf7?auto=format&fit=crop&q=80&w=800',
    price: 'From $25,000 / day',
    description: 'The ultimate in long-range cruising and spacious cabin layouts.',
  },
];

export default function Yachts() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=80&w=2000"
            alt="Yacht"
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
            Yacht Charter
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            Sail the world in absolute luxury
          </motion.p>
        </div>
      </section>

      {/* Yachts Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {YACHTS.map((yacht, idx) => (
            <motion.div
              key={yacht.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="aspect-[4/5] overflow-hidden mb-8">
                <img
                  src={yacht.image}
                  alt={yacht.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-gold mb-2">{yacht.location} | {yacht.length}</p>
              <h3 className="text-3xl font-serif mb-4">{yacht.name}</h3>
              <p className="text-sm text-gray-500 mb-8 line-clamp-3">
                {yacht.description}
              </p>
              <p className="text-sm font-montserrat font-light text-gray-500 mb-8">{yacht.price}</p>
              <Link
                to={`/book/yacht-${yacht.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-block px-10 py-4 border border-charcoal text-xs uppercase tracking-[0.2em] hover:bg-charcoal hover:text-white transition-all duration-300"
              >
                Inquire Now
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Casino Partnership Banner */}
      <section className="bg-charcoal py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Anchor className="text-gold mx-auto mb-8" size={40} />
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-6 italic">Private Casino Night Aboard</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Elevate your yacht charter with a private casino night aboard. We provide professional dealers, high-stakes tables, and a bespoke gaming experience.
          </p>
          <Link
            to="/partners/platinum"
            className="inline-block px-10 py-4 border border-gold text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-white transition-all duration-300"
          >
            Explore Casino Partners
          </Link>
        </div>
      </section>
    </div>
  );
}
