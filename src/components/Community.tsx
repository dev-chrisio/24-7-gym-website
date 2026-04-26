import { motion } from 'motion/react';
import { MessageSquare, Users, TrendingUp } from 'lucide-react';

const activities = [
  { user: '@AlexFit', action: 'hit a new PR in Deadlift', time: '2m ago' },
  { user: '@CoachDavid', action: 'started a new Nutrition Plan', time: '15m ago' },
  { user: '@SarahG', action: 'completed 30 day challenge', time: '1h ago' },
];

export default function Community() {
  return (
    <section id="community" className="py-32 bg-surface-muted relative overflow-hidden">
       {/* Background accent */}
      <div className="absolute -right-20 top-0 text-[20rem] font-black text-white/[0.02] italic select-none uppercase tracking-tighter">
        SQUAD
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter mb-8 max-w-xl">
              Real <span className="text-brand text-shadow-glow">Progress</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-md leading-relaxed">
              We're more than a gym. We're a performance culture where elite standards are the baseline. Connect with the 24/7 squad.
            </p>

            <div className="space-y-6 max-w-lg">
              <div className="p-8 border-l-4 border-brand bg-white/5 backdrop-blur-sm">
                <blockquote className="text-xl font-bold tracking-tight italic mb-4">
                  "The environment here is unmatched. It's not about being better than them, it's about being better than you were yesterday."
                </blockquote>
                <div className="flex items-center gap-4">
                  <img src="/james.png" className="w-12 h-12 rounded-full object-cover border-2 border-brand" alt="James Miller" />
                  <div>
                    <p className="text-sm font-black uppercase tracking-widest">James 'Tank' Miller</p>
                    <p className="text-[10px] text-brand font-bold uppercase tracking-widest italic">Member since 2021</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-1 border-2 border-white/5 bg-surface relative">
               <div className="p-8 border border-white/5">
                  <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.3em] mb-8">
                    <TrendingUp size={16} className="text-brand" />
                    Live Activity Leaderboard
                  </h4>
                  
                  <div className="space-y-6">
                    {activities.map((act, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex justify-between items-center text-xs pb-4 border-b border-white/5"
                      >
                        <div>
                          <span className="text-brand font-black mr-2 uppercase italic">{act.user}</span>
                          <span className="text-gray-400 font-bold uppercase tracking-tight">{act.action}</span>
                        </div>
                        <span className="text-gray-600 font-bold uppercase text-[10px]">{act.time}</span>
                      </motion.div>
                    ))}
                  </div>

                  <button className="mt-10 w-full bg-brand text-black py-4 font-black uppercase tracking-widest text-xs hover:bg-white transition-colors">
                    Join The Community
                  </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
