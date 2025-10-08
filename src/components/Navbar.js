'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ShineButton from './ShineButton';

const Navbar = () => {
  const [colorScheme, setColorScheme] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setColorScheme(mediaQuery.matches);
    const handleChange = e => setColorScheme(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled, colorScheme]);

  useEffect(() => {
    const handleClickOutside = event => {
      if (isMobileMenuOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.hamburger-button')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  return (
    <>
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-7 md:px-6 lg:px-8 py-2 md:py-2.5 flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <Image
                src={mounted && colorScheme ? '/logo-bg-dark.png' : '/logo-bg-white.png'}
                alt="Gen Clouds Logo"
                width={150}
                height={48}
                style={{
                  width: 'clamp(90px, 12vw, 150px)',
                  height: 'auto',
                }}
              />
            </div>
          </Link>
        </div>

        <div className="items-center hidden space-x-6 lg:space-x-8 lg:flex">
          <Link href="/" prefetch={true} className={`${scrolled ? 'text-white hover:text-purple-400' : 'text-gray-800 dark:text-gray-200 hover:text-gn-primary dark:hover:text-purple-400'} font-medium transition-colors duration-200`}>
            Home
          </Link>
          <Link href="/services" prefetch={true} className={`${scrolled ? 'text-white hover:text-purple-400' : 'text-gray-800 dark:text-gray-200 hover:text-gn-primary dark:hover:text-purple-400'} font-medium transition-colors duration-200`}>
            Services
          </Link>
          <Link
            href="/case-studies"
            prefetch={true}
            className={`${scrolled ? 'text-white hover:text-purple-400' : 'text-gray-800 dark:text-gray-200 hover:text-gn-primary dark:hover:text-purple-400'} font-medium transition-colors duration-200`}
          >
            Case Studies
          </Link>
          <Link href="/blog" prefetch={true} className={`${scrolled ? 'text-white hover:text-purple-400' : 'text-gray-800 dark:text-gray-200 hover:text-gn-primary dark:hover:text-purple-400'} font-medium transition-colors duration-200`}>
            Blog
          </Link>
          <Link href="/about" prefetch={true} className={`${scrolled ? 'text-white hover:text-purple-400' : 'text-gray-800 dark:text-gray-200 hover:text-gn-primary dark:hover:text-purple-400'} font-medium transition-colors duration-200`}>
            About
          </Link>
        </div>

        <div className="flex items-center space-x-3 md:space-x-4">
          <Link href="/contact">
            <ShineButton
              shine={false}
              className="px-4 md:px-5 py-2 md:py-[9px] text-sm md:text-base hover:bg-gn-primary transition bg-gn-primary text-white rounded-full flex items-center gap-2 shine-button-orange"
            >
              Contact Us
            </ShineButton>
          </Link>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`${scrolled ? 'text-white' : 'text-gray-800 dark:text-gray-200'} lg:hidden hamburger-button p-2 transition-colors duration-200`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

    </nav>
    {isMobileMenuOpen && (
  <div className="fixed inset-0 z-[9999] bg-black/30 dark:bg-black/50">
    <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-white dark:bg-gray-900 shadow-lg mobile-menu animate-slide-in-right z-[10000]">
      <div className="flex justify-end p-4 md:p-6">
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="text-gray-800 dark:text-gray-200 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors duration-200"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav className="flex flex-col px-4 md:px-6 pb-6 space-y-1">
        <Link 
          href="/" 
          prefetch={true}
          onClick={() => setIsMobileMenuOpen(false)} 
          className="text-gray-800 dark:text-gray-200 py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        >
          Home
        </Link>
        <Link 
          href="/services" 
          prefetch={true}
          onClick={() => setIsMobileMenuOpen(false)} 
          className="text-gray-800 dark:text-gray-200 py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        >
          Services
        </Link>
        <Link 
          href="/case-studies" 
          prefetch={true}
          onClick={() => setIsMobileMenuOpen(false)} 
          className="text-gray-800 dark:text-gray-200 py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        >
          Case Studies
        </Link>
        <Link 
          href="/blog" 
          prefetch={true}
          onClick={() => setIsMobileMenuOpen(false)} 
          className="text-gray-800 dark:text-gray-200 py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        >
          Blog
        </Link>
        <Link 
          href="/about" 
          prefetch={true}
          onClick={() => setIsMobileMenuOpen(false)} 
          className="text-gray-800 dark:text-gray-200 py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        >
          About
        </Link>
        <Link 
          href="/contact" 
          prefetch={true}
          onClick={() => setIsMobileMenuOpen(false)} 
          className="text-gray-800 dark:text-gray-200 py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        >
          Contact
        </Link>

        <div className="pt-4">
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
            <ShineButton
              shine={false}
              className="w-full px-4 py-3 text-white bg-gn-primary rounded-full text-center shadow-lg hover:bg-gn-primary/90 transition-colors duration-200"
            >
              Contact Us
            </ShineButton>
          </Link>
        </div>
      </nav>
    </div>
  </div>
)}

   
</>
  );
};

export default Navbar;