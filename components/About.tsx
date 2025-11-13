'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    'Family-owned artisan doughnut business',
    'Made from scratch every single day',
    'Small-batch, craft approach',
    'High-quality ingredients only',
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Image
              src="/images/lightning-icon.png"
              alt=""
              width={32}
              height={32}
              className="mr-3"
              aria-hidden="true"
            />
            <h2 className="font-lazydog text-4xl md:text-5xl lg:text-6xl text-tdp-black">
              OUR STORY
            </h2>
            <Image
              src="/images/lightning-icon.png"
              alt=""
              width={32}
              height={32}
              className="ml-3"
              aria-hidden="true"
            />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center mb-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-lg md:text-xl text-tdp-black leading-relaxed mb-6">
              We're a <strong>family-owned artisan doughnut business</strong> based in Glynneath, South Wales. 
              Every single doughnut we make is crafted from scratch, using only the good stuff – high-quality 
              ingredients that we'd be proud to serve to our own family.
            </p>
            <p className="text-lg md:text-xl text-tdp-black leading-relaxed mb-6">
              Our <strong>yeast-raised American-style doughnuts</strong> are hand-cut and hand-decorated with 
              care and creativity. We take a small-batch, craft approach because we believe that's what makes 
              the difference between a good doughnut and a damn good doughnut.
            </p>
            <p className="text-lg md:text-xl text-tdp-black leading-relaxed">
              <strong>We don't have a storefront</strong> – instead, we bring our fresh, award-winning doughnuts 
              directly to you at markets and events across South Wales. Come find us and taste the difference 
              that handmade makes!
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-xl"
          >
            <Image
              src="/images/elementor-placeholder-image.png"
              alt="Fresh handmade doughnuts from That Doughnut Place"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              className="flex items-start bg-tdp-cream p-4 rounded-lg"
            >
              <Image
                src="/images/lightning-icon.png"
                alt=""
                width={20}
                height={20}
                className="mr-3 mt-1 flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-tdp-black">{feature}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Second Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="relative h-64 md:h-80 rounded-lg overflow-hidden shadow-xl mt-12"
        >
          <Image
            src="/images/elementor-placeholder-image.png"
            alt="Behind the scenes at That Doughnut Place"
            fill
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}

