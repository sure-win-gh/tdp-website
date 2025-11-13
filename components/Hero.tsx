'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-tdp-cream px-4 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Badge Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 mx-auto">
            <Image
              src="/images/tdp-logo-500x500.png"
              alt="That Doughnut Place"
              fill
              priority
              className="object-contain"
            />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="font-lazydog text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-tdp-black mb-4 leading-tight"
        >
          MADE FRESH, EVERY DAY
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          className="text-xl sm:text-2xl md:text-3xl text-tdp-black mb-3 font-sans"
        >
          Award-Winning American Artisan Doughnuts
        </motion.p>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
          className="flex items-center justify-center text-lg sm:text-xl text-tdp-black mb-12"
        >
          <span>Glynneath, South Wales</span>
          <Image
            src="/images/lightning-icon.png"
            alt=""
            width={20}
            height={20}
            className="ml-2"
            aria-hidden="true"
          />
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
        >
          <a
            href="https://shop.thatdoughnutplace.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-tdp-black text-tdp-cream px-8 py-4 rounded-full font-bold text-lg hover:bg-tdp-yellow hover:text-tdp-black transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-tdp-yellow"
          >
            <Image
              src="/images/lightning-icon.png"
              alt=""
              width={24}
              height={24}
              className="mr-2 brightness-0 invert"
              aria-hidden="true"
            />
            PREORDER NOW
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Image
              src="/images/lightning-icon.png"
              alt="Scroll down"
              width={32}
              height={32}
              className="opacity-50"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

