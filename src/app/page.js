"use client";
import React, { useState } from 'react';
import { Camera, Image as ImageIcon, Phone, Menu, X, Instagram, Mail, ArrowRight, Zap, Target, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import WhatsAppButton from './components/WhatsAppButton';
import Link from 'next/link';

export default function ProductShootWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = ["All", "E-commerce", "Lifestyle", "Beauty", "Food"];
  
  const portfolio = [
    { id: 1, title: "Artisanal Cake", cat: "Food", url: "/images/cake.jpg" },
    { id: 2, title: "Scented Atmosphere", cat: "Beauty", url: "/images/candle.jpg" },
    { id: 3, title: "Morning Brew", cat: "Food", url: "/images/cup.jpg" },
    { id: 4, title: "Luxury Jewelry", cat: "E-commerce", url: "/images/jewl.jpg" },
    { id: 5, title: "Petal Soft", cat: "Beauty", url: "/images/pink.jpg" },
    { id: 6, title: "Plated Perfection", cat: "Food", url: "/images/plate.jpg" },
    { id: 7, title: "Diamond Bloom", cat: "E-commerce", url: "/images/ring.jpg" },
    { id: 8, title: "Shadow Play", cat: "Lifestyle", url: "/images/pl.jpg" },
    { id: 9, title: "Steel & Texture", cat: "Food", url: "/images/spoon.jpg" },
    { id: 10, title: "Coffee Culture", cat: "Food", url: "/images/cups.jpg" },
    {id: 11, title: "Gourmet Spread", cat: "Food", url: "/images/milk.jpg" },
   { id: 12, title: "Sleek Tech", cat: "E-commerce", url: "/images/oil.jpg" },
   { id: 13, title: "Floral Essence", cat: "Beauty", url: "/images/orange.jpg" },
   { id: 14, title: "Urban Edge", cat: "Lifestyle", url: "/images/perfume.webp" },
   { id: 15, title: "Textural Contrast", cat: "Food", url: "/images/prop.webp" },
   { id: 16, title: "Minimalist Design", cat: "E-commerce", url: "/images/perfume2.webp" },
   { id: 17, title: "Soft Focus", cat: "Beauty", url: "/images/serum.jpg" },
   { id: 18, title: "Dynamic Composition", cat: "Lifestyle", url: "/images/shampoo.webp" },
   { id: 19, title: "Gourmet Details", cat: "Food", url: "/images/perfume3.jpg" },
   { id: 20, title: "High-End Fashion", cat: "E-commerce", url: "/images/soda.jpg" },
   { id: 21, title: "Natural Glow", cat: "Beauty", url: "/images/perfume4.jpg" },
  ];

  const services = [
    { icon: <Target className="w-6 h-6" />, title: "Creative Direction", desc: "Concept development and mood boarding tailored to your brand identity." },
    { icon: <Camera className="w-6 h-6" />, title: "Product Photography", desc: "High-resolution studio and lifestyle imagery for web and print." },
    { icon: <Zap className="w-6 h-6" />, title: "Post-Production", desc: "Advanced retouching, color grading, and compositing services." }
  ];

  const navLinks = [
    { name: "Portfolio", href: "#work" },
    { name: "Expertise", href: "#services" },
    { name: "About Us", href: "/about_us" },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-zinc-900 selection:text-white font-sans overflow-x-hidden">
      
      <nav className="fixed w-full z-[100] bg-white/90 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
         <Image src="/images/SJ Logo Png.png" alt="SJ Film Production" className="h-18 md:h-28 w-auto" width={1200} height={600} />
          
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
            {navLinks.map(link => (
                <a key={link.name} href={link.href} className="hover:text-zinc-500 transition-colors">{link.name}</a>
            ))}
            <a href="#contact" className="bg-yellow-600 text-white px-5 py-2 hover:bg-yellow-600 transition-all">Contact Us <Phone className="w-4 h-4 inline-block" /></a>
          </div>

          <button className="md:hidden p-2 z-[110]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 bg-white z-[105] flex flex-col justify-center items-center gap-8 md:hidden"
            >
              {navLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-black uppercase tracking-tighter"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsMenuOpen(false)}
                className="bg-yellow-600 text-white px-8 py-4 text-lg font-bold uppercase"
              >
                Contact Us <Phone className="w-4 h-4 inline-block" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <WhatsAppButton />

      <section className="relative pt-32 sm:pt-48 pb-12 sm:pb-24 px-4 sm:px-6 overflow-hidden bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:30px_30px]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Available for Q3 Shoots
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-6">
              PRODUCT <br className="hidden sm:block" /> PHOTOSHOOT.
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
              We create hyper-visual content that stops the scroll. From luxury jewelry to gourmet food.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <button className="w-full cursor-pointer sm:w-auto bg-yellow-600 text-white px-8 py-5 flex items-center justify-center gap-2 hover:bg-zinc-700 transition-all font-bold">
                Contact Us <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex -space-x-3 items-center">
                {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-zinc-200 overflow-hidden shrink-0">
                        <img src={`https://i.pravatar.cc/150?u=${i+10}`} alt="client" />
                    </div>
                ))}
                <span className="pl-6 text-xs font-bold text-zinc-400 uppercase tracking-wider text-left">Trusted by <br/> 50+ Brands</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative px-4 sm:px-0"
          >
            <div className="relative h-[400px] sm:h-[600px] w-full bg-zinc-900 rounded-3xl sm:rounded-[2rem] overflow-hidden lg:rotate-2 hover:rotate-0 transition-transform duration-700 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000" 
                alt="Hero Product" 
                className="w-full h-full object-cover opacity-80"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="py-20 border-y border-zinc-100 bg-zinc-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div key={i} className="group p-8 bg-white border border-zinc-100 hover:shadow-xl transition-all rounded-2xl">
                <div className="mb-6 p-3 bg-yellow-600 text-white w-fit rounded-lg">
                  {s.icon}
                </div>
                <h3 className="text-lg font-black mb-3 uppercase tracking-tight">{s.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="work" className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col mb-12 gap-6">
            <div>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.4em] mb-2 text-center sm:text-left">Our Portfolio</p>
              <h2 className="text-4xl sm:text-6xl font-black tracking-tighter text-center sm:text-left">SELECTED WORKS</h2>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-8 border-b border-zinc-100 pb-4">
              {categories.map((cat) => (
                <button key={cat} className="text-[10px] font-bold text-zinc-400 hover:text-zinc-900 transition-colors uppercase tracking-[0.2em]">
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {portfolio.map((item) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="break-inside-avoid group relative overflow-hidden bg-zinc-100 rounded-2xl"
              >
                <img 
                  src={item.url} 
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-100 sm:opacity-0 group-hover:opacity-100 transition-all flex flex-col justify-end p-6 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-1 text-zinc-400">{item.cat}</p>
                  <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-20 bg-yellow-600 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-16 lg:items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-4xl sm:text-6xl font-black tracking-tighter mb-12 uppercase leading-none">The Production <br/> Pipeline</h2>
            <div className="space-y-10 text-left">
              {[
                { step: "01", title: "Strategy", text: "We analyze your brand DNA and market positioning before the first shutter click." },
                { step: "02", title: "Shooting", text: "Technical execution with industry-leading lighting and macro precision." },
                { step: "03", title: "Retouching", text: "Pixel-level mastering for a flawless, high-end commercial finish." }
              ].map((step, i) => (
                <div key={i} className="flex flex-col sm:flex-row gap-4 sm:gap-8 group">
                  <span className="text-3xl sm:text-4xl font-black text-white group-hover:text-white transition-colors leading-none">{step.step}</span>
                  <div>
                    <h4 className="text-lg font-bold mb-1 uppercase tracking-wider">{step.title}</h4>
                    <p className="text-white text-sm max-w-sm">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex items-center justify-center pt-12 lg:pt-0">
             <div className="w-64 h-64 sm:w-80 sm:h-80 border border-zinc-800 rounded-full flex items-center justify-center animate-[spin_30s_linear_infinite]">
                <Globe className="w-12 h-12 text-zinc-800" />
             </div>
             <div className="absolute text-center">
                <p className="text-7xl sm:text-9xl font-black tracking-tighter">99<span className="text-3xl sm:text-5xl">%</span></p>
                <p className="text-white text-xs font-bold uppercase tracking-[0.3em]">Success Rate</p>
             </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-white text-zinc-900 pt-20 pb-10 px-4 sm:px-6 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-16 mb-20">
            <div className="lg:col-span-2 text-center lg:text-left">
              <h2 className="text-4xl sm:text-7xl font-black tracking-tighter mb-8 leading-none">
                READY TO ELEVATE <br/> YOUR VISUALS?
              </h2>
              <a href='tel:' className="text-2xl sm:text-4xl font-bold hover:text-zinc-500 transition-colors border-b-2 border-zinc-900 pb-2">+91 8882766254</a>
            </div>
            
            <div className="flex flex-col justify-between items-center lg:items-end gap-12">
              <div className="text-center lg:text-right space-y-4">
                <p className="font-black uppercase tracking-widest text-xs">Connect</p>
                <div className="flex gap-4">
                  <Link href="https://www.instagram.com/sjfilmproductionofficial/" target="_blank" rel="noopener noreferrer">
                    <Instagram size={18} />
                  </Link>
                  <Link href="mailto:sjfilmproduction@gmail.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all cursor-pointer">
                    <Mail size={18} />
                  </Link>
                  <Link href="tel:+918882766254" className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white transition-all cursor-pointer">
                    <Phone size={18} />
                  </Link>
                </div>
              </div>
              <div className="text-center lg:text-right">
                <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-[0.4em]">SJ Films Production</p>
                <p className="text-zinc-400 text-[10px] font-medium mt-1">Third Floor, B-40, Sector 64, Noida, UP, India</p>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-50 flex flex-col sm:flex-row justify-between items-center gap-4">
             <p className="text-zinc-400 text-[9px] font-bold uppercase tracking-widest">© 2026 SJ Films Production</p>
             <div className="flex gap-6 text-[9px] font-bold uppercase tracking-widest text-zinc-400">
                <a href="#" className="hover:text-zinc-900">Privacy</a>
                <a href="#" className="hover:text-zinc-900">Terms</a>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}