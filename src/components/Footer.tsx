import { Link } from 'react-router-dom';
import { SERVICES, PARTNERS } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div>
          <Link to="/" className="text-2xl font-serif tracking-widest text-white mb-6 block">
            THE LUXE CONCIERGE
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            The world's most exclusive concierge service, providing seamless luxury and bespoke experiences for the discerning traveler.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-6">Services</h4>
          <ul className="space-y-4">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link to={service.path} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-6">Partners</h4>
          <ul className="space-y-4">
            {PARTNERS.map((partner) => (
              <li key={partner.id}>
                <Link to={partner.path} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {partner.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-6">Connect</h4>
          <ul className="space-y-4">
            <li>
              <Link to="/membership" className="text-sm text-gray-400 hover:text-white transition-colors">
                Membership
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-sm text-gray-400 hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        <p className="text-xs text-gray-500 uppercase tracking-widest">
          &copy; {new Date().getFullYear()} THE LUXE CONCIERGE. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center space-x-8">
          <p className="text-[10px] text-gray-600 uppercase tracking-widest border border-gray-700 px-2 py-1">
            18+ RESPONSIBLE GAMING
          </p>
          <div className="flex space-x-6">
            <Link to="#" className="text-xs text-gray-500 hover:text-white uppercase tracking-widest">Privacy</Link>
            <Link to="#" className="text-xs text-gray-500 hover:text-white uppercase tracking-widest">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
