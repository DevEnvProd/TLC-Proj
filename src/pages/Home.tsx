import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Globe, Clock } from 'lucide-react';
import { SERVICES, PARTNERS, CURATED_EXPERIENCES } from '../constants';
import { ServiceCard, PartnerCard } from '../components/Cards';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury background"
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-gold uppercase tracking-[0.5em] text-xs mb-8 font-medium"
          >
            THE LUXE CONCIERGE
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-serif text-white mb-10 leading-[1.1] tracking-tight"
          >
            Your world, <span className="italic">elevated</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          >
            Book private jets, luxury stays, and exclusive experiences. The ultimate concierge for the modern high-net-worth individual.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8"
          >
            <Link
              to="/membership"
              className="px-10 py-5 bg-gold text-white text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-gold transition-all duration-500 w-full md:w-auto"
            >
              Become a Member
            </Link>
            <Link
              to="/services/aviation"
              className="px-10 py-5 border border-white text-white text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-rich-black transition-all duration-500 w-full md:w-auto"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-px h-12 bg-white/20 mx-auto mb-4" />
          <p className="text-[10px] uppercase tracking-[0.2em]">Scroll</p>
        </motion.div>
      </section>

      {/* Featured Services */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Our Services</h2>
          <p className="text-gray-500 max-w-xl mx-auto font-light leading-relaxed">
            Curated excellence across every touchpoint of your lifestyle. From the skies to the seas, we manage it all.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Member Benefits Banner */}
      <section className="bg-primary py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="space-y-4">
            <Shield className="mx-auto text-gold" size={32} />
            <h4 className="text-xs uppercase tracking-widest font-semibold">Total Privacy</h4>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Discretion is our priority</p>
          </div>
          <div className="space-y-4">
            <Globe className="mx-auto text-gold" size={32} />
            <h4 className="text-xs uppercase tracking-widest font-semibold">Global Network</h4>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Access anywhere in the world</p>
          </div>
          <div className="space-y-4">
            <Star className="mx-auto text-gold" size={32} />
            <h4 className="text-xs uppercase tracking-widest font-semibold">VIP Status</h4>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Upgrades & priority access</p>
          </div>
          <div className="space-y-4">
            <Clock className="mx-auto text-gold" size={32} />
            <h4 className="text-xs uppercase tracking-widest font-semibold">24/7 Support</h4>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Your concierge is always on</p>
          </div>
        </div>
      </section>

      {/* Curated Experiences Carousel (Static Grid for now) */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 space-y-6 md:space-y-0">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Curated Experiences</h2>
              <p className="text-gray-500 font-light leading-relaxed">
                Hand-picked journeys and events designed to inspire and delight. These are the moments that define a lifetime.
              </p>
            </div>
            <Link to="/services/aviation" className="text-xs uppercase tracking-[0.2em] font-medium text-gold hover:text-charcoal transition-colors flex items-center space-x-2 pb-2 border-b border-gold">
              <span>View All Experiences</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {CURATED_EXPERIENCES.map((exp) => (
              <motion.div
                key={exp.id}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden mb-6">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-2">{exp.location}</p>
                <h3 className="text-2xl font-serif mb-4">{exp.title}</h3>
                <p className="text-sm font-montserrat font-light text-gray-500">{exp.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Showcase */}
      <section className="py-32 bg-primary px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Our Partners</h2>
            <p className="text-gray-500 max-w-xl mx-auto font-light leading-relaxed">
              We collaborate with the world's most prestigious brands to ensure our members receive nothing but the best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {PARTNERS.map((partner) => (
              <PartnerCard key={partner.id} partner={partner} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-charcoal p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">Ready to elevate your world?</h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto font-light">
              Join our exclusive membership program and unlock a world of unparalleled luxury and bespoke service.
            </p>
            <Link
              to="/membership"
              className="inline-block px-12 py-6 bg-gold text-white text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-gold transition-all duration-500"
            >
              Apply for Membership
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
