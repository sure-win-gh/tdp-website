'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import eventsData from '@/data/events.json';
import type { Event } from '@/lib/types';

export default function WhereToFindUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const events: Event[] = eventsData;

  return (
    <section id="locations" className="py-16 md:py-24 bg-tdp-cream">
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
              MARKETS & EVENTS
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
          <p className="text-lg md:text-xl text-tdp-black mt-4">
            We don't have a shop – come find us at these locations!
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300 hover:scale-105 transform"
            >
              <div className="flex items-start">
                <Image
                  src="/images/lightning-icon.png"
                  alt=""
                  width={24}
                  height={24}
                  className="mr-3 mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-xl text-tdp-black mb-2">
                    {event.date}
                  </h3>
                  <p className="text-lg text-tdp-black font-semibold mb-1">
                    {event.eventName}
                  </p>
                  <p className="text-tdp-black/70 mb-1">{event.location}</p>
                  <p className="text-tdp-black/70 font-medium">{event.time}</p>
                  {event.mapLink && (
                    <a
                      href={event.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-tdp-yellow hover:text-tdp-black transition-colors duration-200 mt-2 text-sm font-semibold"
                    >
                      View on Map →
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-tdp-black mb-6">
            Want to guarantee your favorites? Preorder online and pick up at any market!
          </p>
          <a
            href="https://shop.thatdoughnutplace.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-tdp-black text-tdp-cream px-8 py-3 rounded-full font-bold hover:bg-tdp-yellow hover:text-tdp-black transition-all duration-200 transform hover:scale-105"
          >
            <Image
              src="/images/lightning-icon.png"
              alt=""
              width={20}
              height={20}
              className="mr-2 brightness-0 invert"
              aria-hidden="true"
            />
            PREORDER NOW
          </a>
        </motion.div>
      </div>
    </section>
  );
}

