import { motion } from 'motion/react';
import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-brand flex items-center justify-center">
                <div className="w-4 h-4 bg-black rotate-45"></div>
              </div>
              <span className="font-black italic text-2xl tracking-tighter uppercase">24/7 Gym</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 font-bold uppercase tracking-widest italic">
              Transforming lives through professional-grade fitness.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-brand hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black uppercase italic tracking-widest text-xs text-brand mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Workouts', 'Trainers', 'Community', 'Pricing'].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-500 hover:text-white transition-colors text-xs font-black uppercase tracking-[0.2em]">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase italic tracking-widest text-xs text-brand mb-8">Location</h4>
            <div className="text-gray-500 text-xs font-bold uppercase tracking-widest space-y-4">
              <p>123 Fitness Ave, Suite 500<br />New York, NY 10001</p>
              <p className="text-white">Email: hello@247gym.build</p>
              <p className="text-white">Phone: (555) 000-2470</p>
            </div>
          </div>

          <div>
            <h4 className="font-black uppercase italic tracking-widest text-xs text-brand mb-8">Newsletter</h4>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6 leading-relaxed">Stay updated with the latest training tips and events.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-white/5 border border-white/10 py-4 px-6 text-xs uppercase tracking-widest focus:outline-none focus:border-brand"
              />
              <button className="absolute right-2 top-2 w-10 h-10 bg-brand flex items-center justify-center text-black hover:scale-105 transition-transform">
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Rail inspired by theme */}
        <div className="h-24 border-t border-white/10 flex flex-col md:flex-row items-center justify-between px-6 bg-black/50 backdrop-blur-md">
          <div className="flex flex-col md:flex-row items-center gap-12 py-4">
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Next Session</span>
              <span className="font-bold text-xs uppercase tracking-tight">HIIT Cardio @ 06:00 AM</span>
            </div>
            <div className="hidden md:block w-px h-8 bg-gray-800"></div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Staff On Duty</span>
              <span className="font-bold text-xs uppercase tracking-tight">Jordan & Sarah</span>
            </div>
          </div>
          <div className="flex gap-10 text-[10px] uppercase tracking-[0.2em] font-black text-white/20 pb-4 md:pb-0">
            <p>© 2024 24/7 Gym.</p>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
