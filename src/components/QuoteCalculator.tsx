import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';

export default function QuoteCalculator() {
  const [formData, setFormData] = useState({
    service: '',
    destination: '',
    date: '',
    guests: '1',
  });

  const [quote, setQuote] = useState<number | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock calculation logic
    const basePrice = 5000;
    const multiplier = parseInt(formData.guests) * 1.5;
    setQuote(basePrice * multiplier);
  };

  return (
    <div className="bg-white border border-primary p-10 shadow-2xl max-w-2xl mx-auto">
      <h3 className="text-3xl font-serif mb-8 text-center tracking-wide">Instant Quote Generator</h3>
      <form onSubmit={handleCalculate} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Service Type</label>
          <select
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full bg-primary border-none p-4 text-sm focus:ring-1 focus:ring-gold outline-none"
          >
            <option value="">Select Service</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Destination</label>
          <input
            type="text"
            placeholder="e.g. Monaco, Macau"
            required
            value={formData.destination}
            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
            className="w-full bg-primary border-none p-4 text-sm focus:ring-1 focus:ring-gold outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Preferred Date</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full bg-primary border-none p-4 text-sm focus:ring-1 focus:ring-gold outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Number of Guests</label>
          <input
            type="number"
            min="1"
            required
            value={formData.guests}
            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
            className="w-full bg-primary border-none p-4 text-sm focus:ring-1 focus:ring-gold outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-5 bg-charcoal text-white text-xs uppercase tracking-[0.3em] hover:bg-gold transition-colors duration-300"
          >
            Calculate Estimate
          </motion.button>
        </div>
      </form>

      {quote !== null && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 pt-12 border-t border-primary text-center"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2">Estimated Starting Price</p>
          <p className="text-5xl font-serif text-gold mb-8">
            ${quote.toLocaleString()}
          </p>
          <button className="px-10 py-4 border border-charcoal text-xs uppercase tracking-[0.2em] hover:bg-charcoal hover:text-white transition-all duration-300">
            Request Formal Proposal
          </button>
        </motion.div>
      )}
    </div>
  );
}
