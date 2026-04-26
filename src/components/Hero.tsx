import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Gym Interior"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 text-left">
        <div className="md:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block px-3 py-1 bg-brand text-black text-[10px] font-black uppercase tracking-[0.2em] mb-6 w-fit"
          >
            Never Closed • Always Grinding
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(3rem,10vw,110px)] leading-[0.85] font-black italic uppercase tracking-tighter mb-8"
          >
            Push Your <br />
            <span className="text-brand text-shadow-glow">Limits</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-gray-400 text-lg max-w-md mb-10 leading-relaxed"
          >
            Premium equipment, elite coaching, and a recovery suite that never sleeps. The only thing missing is your presence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white text-black px-10 py-5 text-lg font-black uppercase tracking-tighter hover:bg-brand transition-all w-full sm:w-auto"
            >
              Start Trial Now
            </motion.button>
            
            <motion.button 
              whileHover={{ x: 5 }}
              className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-white/80 hover:text-white transition-colors"
            >
              <span className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center">▶</span>
              Tour the Space
            </motion.button>
          </motion.div>
        </div>

        {/* Right Side: Stats & Visuals - Inspired by Theme */}
        <div className="md:col-span-5 hidden md:flex flex-col justify-center gap-4 relative">
          <div className="h-64 bg-gray-900 border-l-4 border-brand overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600&auto=format&fit=crop" 
              alt="Gym" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <span className="text-4xl font-black italic">01</span>
              <p className="text-xs uppercase font-bold text-brand">Hypertrophy Labs</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-white/5 border border-white/10 backdrop-blur-sm">
              <p className="text-4xl font-black text-brand mb-1">15k+</p>
              <p className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Active Members</p>
            </div>
            <div className="p-6 bg-white/5 border border-white/10 backdrop-blur-sm">
              <p className="text-4xl font-black text-white mb-1">24/7</p>
              <p className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Access Granted</p>
            </div>
          </div>

          <div className="absolute -right-8 top-20 p-6 bg-brand text-black w-48 shadow-2xl rotate-3">
            <p className="font-black italic text-2xl leading-none uppercase">No Contract</p>
            <p className="text-[10px] font-bold uppercase mt-2">Cancel Anytime</p>
          </div>
        </div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-10 top-0 bottom-0 w-px bg-white/5 hidden lg:block" />
      <div className="absolute right-10 top-0 bottom-0 w-px bg-white/5 hidden lg:block" />
    </section>
  );
}
