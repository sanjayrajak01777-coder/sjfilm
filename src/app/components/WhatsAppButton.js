"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

export default function ContactHub() {
  const whatsappNumber = "918882766254";
  const callNumber = "+918882766254";
  const message = "Hi SJ Film Production! I'd like to inquire about a product shoot.";
  const encodedMessage = encodeURIComponent(message);
  
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col items-end gap-4">
      
      {/* --- Call Button --- */}
      <motion.a
        href={`tel:${callNumber}`}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-3 bg-zinc-900 text-white pl-5 pr-4 py-3 rounded-full shadow-2xl border border-white/10 group"
      >
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 leading-none mb-1">
            Voice Call
          </span>
          <span className="text-xs font-black uppercase tracking-widest">
            Call Expert
          </span>
        </div>
        <div className="bg-white/10 p-2 rounded-full group-hover:bg-white/20 transition-colors">
          <Phone size={18} className="fill-white" />
        </div>
      </motion.a>

      {/* --- WhatsApp Button --- */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex flex-col items-end group"
      >
        {/* Persistent "Instant Reply" Label */}
        <div className="mb-2 bg-zinc-900 text-white text-[9px] font-black uppercase tracking-[0.2em] py-1 px-3 rounded-md shadow-lg animate-bounce">
          Instant Reply
        </div>

        <div className="flex items-center gap-3 bg-[#25D366] text-white pl-5 pr-4 py-3 rounded-full shadow-2xl">
          <span className="text-xs font-black uppercase tracking-widest">
            Chat with us
          </span>
          <div className="relative">
            <span className="absolute inset-0 rounded-full bg-white/40 animate-ping" />
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
              alt="WhatsApp"
              className="relative w-6 h-6 sm:w-7 sm:h-7 object-contain" 
            />
          </div>
        </div>
      </motion.a>

    </div>
  );
}