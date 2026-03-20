import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export default function Booking() {
  const { service } = useParams();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primary px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 md:p-24 text-center shadow-2xl max-w-2xl w-full"
        >
          <CheckCircle className="text-gold mx-auto mb-8" size={64} />
          <h2 className="text-4xl font-serif mb-6">Request Received</h2>
          <p className="text-gray-500 text-lg mb-10 font-light leading-relaxed">
            Your inquiry for <span className="text-gold font-medium uppercase tracking-widest">{service?.replace(/-/g, ' ')}</span> has been received. A dedicated concierge will contact you shortly to discuss your requirements.
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Redirecting to homepage...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white pt-32 pb-32 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.5em] text-gold mb-4">Service Request</p>
          <h1 className="text-4xl md:text-5xl font-serif mb-6">Inquire About {service?.replace(/-/g, ' ')}</h1>
          <p className="text-gray-500 font-light max-w-xl mx-auto">
            Please provide your details and requirements below. Our concierge team will curate a bespoke proposal tailored to your needs.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Full Name</label>
              <input
                type="text"
                required
                className="w-full bg-primary border-none p-5 text-sm focus:ring-1 focus:ring-gold outline-none"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Email Address</label>
              <input
                type="email"
                required
                className="w-full bg-primary border-none p-5 text-sm focus:ring-1 focus:ring-gold outline-none"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Phone Number</label>
              <input
                type="tel"
                required
                className="w-full bg-primary border-none p-5 text-sm focus:ring-1 focus:ring-gold outline-none"
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Preferred Date</label>
              <input
                type="date"
                required
                className="w-full bg-primary border-none p-5 text-sm focus:ring-1 focus:ring-gold outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">Additional Requirements</label>
            <textarea
              rows={6}
              className="w-full bg-primary border-none p-5 text-sm focus:ring-1 focus:ring-gold outline-none resize-none"
              placeholder="Please describe your specific needs, preferences, or any special requests..."
            />
          </div>

          <div className="pt-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-6 bg-charcoal text-white text-xs uppercase tracking-[0.3em] hover:bg-gold transition-colors duration-300"
            >
              Submit Inquiry
            </motion.button>
          </div>
        </form>
      </div>
    </div>
  );
}
