"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, Clapperboard, ShoppingBag, Baby, ArrowRight, PlayCircle } from 'lucide-react';

const pillars = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Weddings & Pre-Weddings",
    desc: "Capturing the raw emotion of your union with a cinematic approach. We don't just record events; we document legacies."
  },
  {
    icon: <Baby className="w-6 h-6" />,
    title: "Maternity & Baby Shoots",
    desc: "Preserving the fleeting, tender moments of new beginnings with a gentle, artistic touch and comfortable studio environment."
  },
  {
    icon: <Clapperboard className="w-6 h-6" />,
    title: "Film & Ad Production",
    desc: "From conceptualization to the final cut. We produce high-impact commercial ads and films that resonate with your audience."
  },
  {
    icon: <ShoppingBag className="w-6 h-6" />,
    title: "Professional Product Shoots",
    desc: "Precision-driven imagery for e-commerce and high-end brands. We focus on texture, lighting, and detail that drives sales."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 pt-20 font-sans selection:bg-zinc-900 selection:text-white">
      
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-8xl font-black tracking-tighter leading-none mb-8 uppercase">
              Stories Told <br/> <span className="text-zinc-400 font-light italic">Through the Lens.</span>
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed">
              SJ Film Production is a Noida-based creative studio dedicated to capturing life's most precious milestones and building powerful commercial identities.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
          <div className="md:col-span-2 rounded-3xl overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80" alt="Wedding" className="w-full h-full object-cover transition-all duration-700" />
            <div className="absolute bottom-6 left-6 text-white"><span className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">Cinematic Weddings</span></div>
          </div>
          <div className="rounded-3xl overflow-hidden relative group">
            <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80" alt="Baby Shoot" className="w-full h-full object-cover transition-all duration-700" />
            <div className="absolute bottom-6 left-6 text-white"><span className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">Newborn Art</span></div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-black uppercase tracking-tighter border-l-4 border-zinc-900 pl-6">Our Expertise</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all"
              >
                <div className="mb-6 text-zinc-900">{pillar.icon}</div>
                <h3 className="text-lg font-black uppercase mb-4 leading-tight">{pillar.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tighter mb-8 uppercase leading-none">
              Life and Business <br/> <span className="text-zinc-400">In Frames.</span>
            </h2>
            <div className="space-y-6 text-lg text-zinc-600">
              <p>
                Whether it's the nervous smile before a <strong>pre-wedding</strong> shoot, the peaceful sleep of a <strong>newborn</strong>, or the sharp glisten of a <strong>luxury product</strong>—we see the story.
              </p>
              <p>
                Our <strong>Ad Production</strong> wing works with brands to create high-retention video content, while our <strong>Film</strong> department focuses on storytelling that leaves an impact. Based in Noida, we serve clients across India with a commitment to quality and punctuality.
              </p>
            </div>
          </div>
          <div className="bg-zinc-900 aspect-video rounded-3xl flex items-center justify-center relative overflow-hidden group cursor-pointer">
             <PlayCircle className="text-white w-20 h-20 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all z-10" />
             <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80" className="absolute inset-0 w-full h-full object-cover opacity-40" alt="Showreel" />
          </div>
        </div>
      </section>

      <section className="py-24 bg-yellow-600 text-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl sm:text-7xl font-black tracking-tighter mb-10 leading-none">
            READY TO CREATE <br/> SOMETHING ICONIC?
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="tel:+918882766254" className="bg-white text-yellow-600 px-10 py-5 font-black uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center gap-3">
              Book a Shoot <ArrowRight size={18} />
            </a>
       
          </div>
        </div>
      </section>

    </div>
  );
}