"use client";
import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Portfolio", href: "/#work" },
    { name: "Expertise", href: "/#services" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <nav className="fixed w-full z-[100] bg-white/90 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <Image 
            src="/images/SJ Logo Png.png" 
            alt="SJ Film Production" 
            className="h-16 md:h-28 w-auto object-contain" 
            width={300} 
            height={100} 
          />
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-zinc-900">
          {navLinks.map(link => (
            <Link key={link.name} href={link.href} className="hover:text-yellow-600 transition-colors">
              {link.name}
            </Link>
          ))}
          <Link href="tel:+918882766254" className="bg-yellow-600 text-white px-5 py-2 hover:bg-zinc-800 transition-all flex items-center gap-2">
            Contact Us <Phone className="w-3 h-3" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 z-[110]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-[105] flex flex-col justify-center items-center gap-8 md:hidden"
          >
            {navLinks.map(link => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-3xl font-black uppercase tracking-tighter"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="tel:+918882766254"
              onClick={() => setIsMenuOpen(false)}
              className="bg-yellow-600 text-white px-8 py-4 text-lg font-bold uppercase flex items-center gap-3"
            >
              Contact Us <Phone size={20} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}