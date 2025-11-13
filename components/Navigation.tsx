'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'About', id: 'about' },
    { label: 'Instagram', id: 'instagram' },
    { label: 'Locations', id: 'locations' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-tdp-cream/95 backdrop-blur-sm shadow-md' : 'bg-tdp-cream/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="relative h-8 w-40 sm:h-10 sm:w-48 lg:h-12 lg:w-56 focus:outline-none focus:ring-2 focus:ring-tdp-yellow rounded"
            aria-label="That Doughnut Place - Return to top"
          >
            <Image
              src="/images/tdp-logo-500x100.png"
              alt="That Doughnut Place"
              fill
              className="object-contain"
              priority
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-tdp-black hover:text-tdp-yellow transition-colors duration-200 font-medium"
              >
                {link.label}
              </button>
            ))}
            <a
              href="https://shop.thatdoughnutplace.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-tdp-black text-tdp-cream px-6 py-2 rounded-full font-bold hover:bg-tdp-yellow hover:text-tdp-black transition-all duration-200 transform hover:scale-105"
            >
              PREORDER
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-tdp-yellow"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-tdp-black transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-full h-0.5 bg-tdp-black transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`w-full h-0.5 bg-tdp-black transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-tdp-cream border-t border-tdp-black/10"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="flex items-center w-full text-left text-lg font-medium text-tdp-black hover:text-tdp-yellow transition-colors duration-200"
                >
                  <Image
                    src="/images/lightning-icon.png"
                    alt=""
                    width={16}
                    height={16}
                    className="mr-3"
                    aria-hidden="true"
                  />
                  {link.label}
                </button>
              ))}
              <a
                href="https://shop.thatdoughnutplace.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full bg-tdp-black text-tdp-cream px-6 py-4 rounded-full font-bold hover:bg-tdp-yellow hover:text-tdp-black transition-all duration-200 mt-4"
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

