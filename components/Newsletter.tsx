'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

export default function Newsletter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }
    
    if (!consent) {
      setStatus('error');
      setMessage('Please agree to receive marketing emails');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage('Welcome to the TDP family! 🍩⚡');
        setEmail('');
        setConsent(false);
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Failed to subscribe. Please try again later.');
    }
  };

  return (
    <section className="py-16 md:py-24 bg-tdp-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-48 h-10 mx-auto mb-8"
          >
            <Image
              src="/images/tdp-logo-500x100-light.png"
              alt="That Doughnut Place"
              fill
              className="object-contain"
            />
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-center justify-center mb-6">
              <Image
                src="/images/lightning-icon.png"
                alt=""
                width={32}
                height={32}
                className="mr-3 brightness-0 invert opacity-80"
                aria-hidden="true"
              />
              <h2 className="font-lazydog text-4xl md:text-5xl lg:text-6xl text-tdp-cream">
                NEVER MISS A DOUGHNUT
              </h2>
              <Image
                src="/images/lightning-icon.png"
                alt=""
                width={32}
                height={32}
                className="ml-3 brightness-0 invert opacity-80"
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-tdp-cream/90 mb-8 max-w-2xl mx-auto"
          >
            Get notified about market locations, special flavors, and exclusive events
          </motion.p>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="max-w-md mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-tdp-cream text-tdp-black px-6 py-4 rounded-full focus:outline-none focus:ring-4 focus:ring-tdp-yellow text-lg"
                disabled={status === 'loading'}
                aria-label="Email address"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-tdp-yellow text-tdp-black px-8 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-tdp-cream disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {status === 'loading' ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Image
                      src="/images/lightning-icon.png"
                      alt=""
                      width={24}
                      height={24}
                      aria-hidden="true"
                    />
                  </motion.div>
                ) : (
                  <>
                    <Image
                      src="/images/lightning-icon.png"
                      alt=""
                      width={24}
                      height={24}
                      className="mr-2"
                      aria-hidden="true"
                    />
                    SUBSCRIBE
                  </>
                )}
              </button>
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start text-left mb-4">
              <input
                type="checkbox"
                id="consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 mr-3 w-5 h-5 accent-tdp-yellow focus:ring-2 focus:ring-tdp-yellow"
                disabled={status === 'loading'}
              />
              <label htmlFor="consent" className="text-sm text-tdp-cream/80 cursor-pointer">
                By subscribing, you agree to receive marketing emails from That Doughnut Place. 
                You can unsubscribe at any time. We respect your privacy.
              </label>
            </div>

            {/* Status Messages */}
            {message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-sm p-3 rounded-lg ${
                  status === 'success'
                    ? 'bg-tdp-yellow/20 text-tdp-cream'
                    : 'bg-red-500/20 text-red-200'
                }`}
              >
                {message}
              </motion.div>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}

