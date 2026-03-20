import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Star, Shield, Globe, Clock } from 'lucide-react';

const SPA_EXPERIENCES = [
  {
    title: 'Luxury Spa Treatments',
    location: '5-Star Resorts',
    description: 'Bespoke wellness treatments at the world\'s most prestigious luxury spas.',
    image: 'https://images.unsplash.com/photo-1544161515-4af6b1d46152?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Private Wellness Retreats',
    location: 'Global',
    description: 'Curated wellness journeys designed to rejuvenate the mind, body, and soul.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Casino Resort Spa Packages',
    location: 'Exclusive Access',
    description: 'Exclusive spa packages at our partner casino resorts, including VIP access and upgrades.',
    image: 'https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Spa() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544161515-4af6b1d46152?auto=format&fit=crop&q=80&w=2000"
            alt="Spa"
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
            Spa & Wellness
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            Rejuvenate your world
          </motion.p>
        </div>
      </section>

      {/* Experiences Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {SPA_EXPERIENCES.map((exp, idx) => (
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
                to={`/book/spa-${exp.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="inline-block px-10 py-4 border border-charcoal text-xs uppercase tracking-[0.2em] hover:bg-charcoal hover:text-white transition-all duration-300"
              >
                Inquire Now
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Wellness Partners Section */}
      <section className="bg-primary py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Heart className="text-gold mx-auto mb-8" size={40} />
          <h2 className="text-3xl md:text-4xl font-serif mb-6 italic">Wellness Partners</h2>
          <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            We partner with the world's most prestigious wellness brands to ensure our members receive nothing but the best.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-serif tracking-widest">AMAN SPA</span>
            <span className="text-2xl font-serif tracking-widest">SIX SENSES</span>
            <span className="text-2xl font-serif tracking-widest">ESPA</span>
            <span className="text-2xl font-serif tracking-widest">LA PRAIRIE</span>
          </div>
        </div>
      </section>
    </div>
  );
}
