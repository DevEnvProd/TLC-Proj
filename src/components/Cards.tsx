import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Service, Partner, MembershipTier } from '../types';

export function ServiceCard({ service }: { service: Service; key?: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden bg-white border border-primary p-6 transition-all duration-500 hover:shadow-2xl"
    >
      <div className="aspect-[4/5] overflow-hidden mb-8">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </div>
      <h3 className="text-2xl font-serif mb-4 group-hover:text-gold transition-colors">
        {service.title}
      </h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-8">
        {service.description}
      </p>
      <Link
        to={service.path}
        className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-medium text-rich-black hover:text-gold transition-colors"
      >
        <span>Inquire</span>
        <ArrowRight size={14} />
      </Link>
    </motion.div>
  );
}

export function PartnerCard({ partner }: { partner: Partner; key?: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white border border-primary p-8 flex flex-col items-center text-center transition-all duration-500 hover:shadow-xl"
    >
      <div className="w-24 h-24 rounded-full overflow-hidden mb-8 border border-primary p-2">
        <img
          src={partner.logo}
          alt={partner.name}
          className="w-full h-full object-cover rounded-full"
          referrerPolicy="no-referrer"
        />
      </div>
      <h3 className="text-xl font-serif mb-4">{partner.name}</h3>
      <p className="text-sm text-gray-500 mb-8 line-clamp-2">
        {partner.description}
      </p>
      <div className="space-y-2 mb-10">
        {partner.benefits.slice(0, 2).map((benefit, idx) => (
          <p key={idx} className="text-[10px] uppercase tracking-widest text-gold font-medium">
            &bull; {benefit}
          </p>
        ))}
      </div>
      <Link
        to={partner.path}
        className="w-full py-3 border border-charcoal text-[10px] uppercase tracking-[0.2em] hover:bg-charcoal hover:text-white transition-all duration-300"
      >
        Partner Details
      </Link>
    </motion.div>
  );
}

export function MembershipCard({ tier }: { tier: MembershipTier; key?: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={`bg-white border-t-4 ${tier.color} p-10 flex flex-col h-full shadow-sm hover:shadow-2xl transition-all duration-500`}
    >
      <h3 className="text-2xl font-serif mb-2">{tier.name}</h3>
      <p className="text-gold font-montserrat font-light tracking-widest text-sm mb-10">
        {tier.price}
      </p>
      <ul className="space-y-6 mb-12 flex-grow">
        {tier.features.map((feature, idx) => (
          <li key={idx} className="flex items-start space-x-3 text-sm text-gray-500 leading-relaxed">
            <span className="text-gold mt-1">&bull;</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        to={`/book/membership-${tier.id}`}
        className="w-full py-4 bg-charcoal text-white text-center text-xs uppercase tracking-[0.2em] hover:bg-gold transition-colors duration-300"
      >
        Select Tier
      </Link>
    </motion.div>
  );
}
