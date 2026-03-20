import { motion } from 'framer-motion';
import { Shield, Globe, Clock, Star } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000"
            alt="About Us"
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
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 text-lg uppercase tracking-[0.3em]"
          >
            The world's most exclusive concierge
          </motion.p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 italic">Concierge Philosophy</h2>
            <p className="text-gray-500 text-lg mb-8 font-light leading-relaxed">
              At The Luxe Concierge, we believe that luxury is not just about the destination, but the journey. Our philosophy is built on three pillars: discretion, excellence, and bespoke service.
            </p>
            <p className="text-gray-500 text-lg mb-12 font-light leading-relaxed">
              We curate every aspect of your lifestyle, from the skies to the seas, ensuring that every touchpoint is seamless and unparalleled. Our global network of partners and dedicated personal concierges are available 24/7 to manage your every need.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <Shield className="text-gold" size={24} />
                <h4 className="text-xs uppercase tracking-widest font-semibold">Total Privacy</h4>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-relaxed">Discretion is our priority</p>
              </div>
              <div className="space-y-2">
                <Globe className="text-gold" size={24} />
                <h4 className="text-xs uppercase tracking-widest font-semibold">Global Network</h4>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-relaxed">Access anywhere in the world</p>
              </div>
            </div>
          </div>
          <div className="aspect-square overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200"
              alt="Luxury Interior"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Curators Section */}
      <section className="bg-primary py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Our Curators</h2>
            <p className="text-gray-500 max-w-xl mx-auto font-light leading-relaxed">
              Meet the fictional luxury travel experts who curate every aspect of your lifestyle.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 border border-primary text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-8 border border-primary p-2">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
                  alt="Curator 1"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-xl font-serif mb-2">Alexander Sterling</h4>
              <p className="text-[10px] uppercase tracking-widest text-gold mb-6">Luxury Travel Expert</p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Alexander has spent over two decades curating bespoke travel experiences for the world's most discerning travelers.
              </p>
            </div>
            <div className="bg-white p-10 border border-primary text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-8 border border-primary p-2">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
                  alt="Curator 2"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-xl font-serif mb-2">Isabella Montgomery</h4>
              <p className="text-[10px] uppercase tracking-widest text-gold mb-6">Lifestyle Curator</p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Isabella specializes in fine dining, wellness, and exclusive events, ensuring that every moment is curated to perfection.
              </p>
            </div>
            <div className="bg-white p-10 border border-primary text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-8 border border-primary p-2">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
                  alt="Curator 3"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-xl font-serif mb-2">Sebastian Thorne</h4>
              <p className="text-[10px] uppercase tracking-widest text-gold mb-6">Casino Concierge</p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Sebastian manages our partner casino relationships, providing our members with unparalleled access and benefits.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
