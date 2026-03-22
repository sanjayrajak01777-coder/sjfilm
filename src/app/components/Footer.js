"use client";
import React from 'react';
import Link from 'next/link';
import { Instagram, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-white text-zinc-900 pt-20 pb-10 px-4 sm:px-6 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-16 mb-20">
          <div className="lg:col-span-2 text-center lg:text-left">
            <h2 className="text-4xl sm:text-7xl font-black tracking-tighter mb-8 leading-none uppercase">
              Ready to elevate <br/> your visuals?
            </h2>
            <Link href="tel:+918882766254" className="text-2xl sm:text-4xl font-bold hover:text-yellow-600 transition-colors border-b-2 border-zinc-900 pb-2">
              +91 8882766254
            </Link>
          </div>
          
          <div className="flex flex-col justify-between items-center lg:items-end gap-12">
            <div className="text-center lg:text-right space-y-4">
              <p className="font-black uppercase tracking-widest text-xs">Connect</p>
              <div className="flex gap-4">
                <Link href="https://www.instagram.com/sjfilmproductionofficial/" target="_blank" className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-yellow-600 hover:text-white transition-all">
                  <Instagram size={18} />
                </Link>
                <Link href="mailto:sjfilmproduction@gmail.com" className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-yellow-600 hover:text-white transition-all">
                  <Mail size={18} />
                </Link>
                <Link href="tel:+918882766254" className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-yellow-600 hover:text-white transition-all">
                  <Phone size={18} />
                </Link>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.4em]">SJ Films Production</p>
              <p className="text-zinc-400 text-[10px] font-medium mt-1 uppercase">B-40, Sector 64, Noida, UP</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-400 text-[9px] font-bold uppercase tracking-widest">© 2026 SJ Films Production</p>
          <div className="flex gap-6 text-[9px] font-bold uppercase tracking-widest text-zinc-400">
            <Link href="#" className="hover:text-zinc-900">Privacy Policy</Link>
            <Link href="#" className="hover:text-zinc-900">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}