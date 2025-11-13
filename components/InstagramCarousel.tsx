'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

export default function InstagramCarousel() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Placeholder images - will be replaced with Instagram feed
  const placeholderImages = Array(8).fill('/images/elementor-placeholder-image.png');

  return (
    <section id="instagram" className="py-16 md:py-24 bg-tdp-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <h2 className="font-lazydog text-4xl md:text-5xl lg:text-6xl text-tdp-black mb-4">
            FOLLOW OUR DOUGHNUT JOURNEY
          </h2>
          <a
            href="https://instagram.com/thatdoughnutplace"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-xl md:text-2xl text-tdp-black hover:text-tdp-yellow transition-colors duration-200"
          >
            <Image
              src="/images/lightning-icon.png"
              alt=""
              width={24}
              height={24}
              className="mr-2"
              aria-hidden="true"
            />
            @thatdoughnutplace
            <Image
              src="/images/lightning-icon.png"
              alt=""
              width={24}
              height={24}
              className="ml-2"
              aria-hidden="true"
            />
          </a>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {placeholderImages.map((image, index) => (
              <motion.a
                key={index}
                href="https://instagram.com/thatdoughnutplace"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="flex-shrink-0 w-64 h-64 md:w-80 md:h-80 snap-center group"
              >
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <Image
                    src={image}
                    alt={`Doughnut from That Doughnut Place - Image ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-tdp-black/0 group-hover:bg-tdp-black/10 transition-colors duration-300" />
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll hint */}
          <div className="flex justify-center mt-6 md:hidden">
            <div className="flex items-center text-sm text-tdp-black/60">
              <span>Swipe to see more</span>
              <Image
                src="/images/lightning-icon.png"
                alt=""
                width={16}
                height={16}
                className="ml-2 opacity-60"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="https://instagram.com/thatdoughnutplace"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-tdp-black text-tdp-cream px-8 py-3 rounded-full font-bold hover:bg-tdp-yellow hover:text-tdp-black transition-all duration-200 transform hover:scale-105"
          >
            Follow Us on Instagram
            <Image
              src="/images/lightning-icon.png"
              alt=""
              width={20}
              height={20}
              className="ml-2 brightness-0 invert"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}

