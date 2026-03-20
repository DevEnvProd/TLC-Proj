import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Hotel, Star, Shield, Globe, Clock } from 'lucide-react';

const PROPERTIES = [
  {
    name: 'Marina Bay Sands',
    location: 'Singapore',
    type: 'Casino Resort',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    price: 'From $1,200 / night',
    benefits: ['Infinity Pool Access', 'VIP Check-in', 'Suite Upgrades'],
  },
  {
    name: 'The Venetian Macau',
    location: 'Macau',
    type: 'Casino Resort',
    image: 'https://images.unsplash.com/photo-1546412414-e1885261bb9b?auto=format&fit=crop&q=80&w=800',
    price: 'From $1,500 / night',
    benefits: ['Gondola VIP Experience', 'Private Gaming Access', 'Luxury Suite Upgrades'],
  },
  {
    name: 'Resorts World Genting',
    location: 'Malaysia',
    type: 'Casino Resort',
    image: 'https://images.unsplash.com/photo-1623718649591-311775a30c43?auto=format&fit=crop&q=80&w=800',
    price: 'From $800 / night',
    benefits: ['Private Gaming Suites', 'Luxury Transportation', 'Exclusive Event Access'],
  },
  {
    name: 'The Peninsula',
    location: 'Hong Kong',
    type: 'Luxury Hotel',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800',
    price: 'From $2,000 / night',
    benefits: ['Rolls-Royce Transfer', 'Personal Butler Service', 'Michelin-star Dining'],
  },
];

export default function Stays() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Hotel"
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
            Luxury Stays
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            The world's most prestigious addresses
          </motion.p>
        </div>
      </section>

      {/* Properties Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {PROPERTIES.map((prop, idx) => (
            <motion.div
              key={prop.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="aspect-[16/10] overflow-hidden mb-8">
                <img
                  src={prop.image}
                  alt={prop.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gold mb-2">{prop.location} | {prop.type}</p>
                  <h3 className="text-3xl font-serif mb-2">{prop.name}</h3>
                </div>
                <p className="text-sm font-montserrat font-light text-gray-500">{prop.price}</p>
              </div>
              <div className="space-y-2 mb-8">
                {prop.benefits.map((benefit, bIdx) => (
                  <p key={bIdx} className="text-xs text-gray-400 uppercase tracking-widest flex items-center space-x-2">
                    <span className="text-gold">&bull;</span>
                    <span>{benefit}</span>
                  </p>
                ))}
              </div>
              <Link
                to={`/book/stay-${prop.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-block px-10 py-4 bg-charcoal text-white text-xs uppercase tracking-[0.2em] hover:bg-gold transition-all duration-300"
              >
                Inquire Now
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Casino Partner Packages */}
      <section className="bg-primary py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-serif mb-8 italic">Stay & Play Packages</h2>
          <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Unlock exclusive casino partner packages when you book your stay through The Luxe Concierge. Enjoy VIP check-in, suite upgrades, and private gaming access.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Macau Elite</h4>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Private Gaming Salon Access</p>
            </div>
            <div className="bg-white p-8 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Singapore Sky</h4>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Infinity Pool VIP Cabana</p>
            </div>
            <div className="bg-white p-8 border border-primary">
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-4 text-gold">Genting Peak</h4>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Luxury Transportation Credits</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
