import { motion } from 'motion/react';
import { Award, Star } from 'lucide-react';

const trainers = [
  {
    name: 'Marcus Thorne',
    specialty: 'Elite Powerlifting',
    bio: '10+ years in strength sports. Former national champion focused on raw power and mechanics.',
    image: '/marcus.jpg',
  },
  {
    name: 'Elena Rodriguez',
    specialty: 'Mobility & Flow',
    bio: 'Bridging the gap between athletic performance and sustainable longevity.',
    image: '/elena.jpg',
  },
  {
    name: "David 'The Ox' Wu",
    specialty: 'Hypertrophy Specialist',
    bio: 'Expert in scientific muscle growth and bodybuilding prep with zero fluff.',
    image: '/david.jpg',
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-32 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter mb-4"
          >
            Elite <span className="text-brand">Coaching</span>
          </motion.h2>
          <div className="flex items-center gap-4 text-gray-500 font-bold uppercase tracking-[0.3em] text-xs">
            <Award size={14} className="text-brand" />
            <span>Certified Professionals Only</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className="relative h-[450px] overflow-hidden border-l-4 border-brand">
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <div className="flex gap-1 text-brand mb-2">
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                  <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-1">{trainer.name}</h3>
                  <p className="text-brand text-xs font-black uppercase tracking-widest mb-4">{trainer.specialty}</p>
                  
                  <div className="h-px w-full bg-white/20 mb-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <p className="text-gray-400 text-xs font-medium leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity">
                    {trainer.bio}
                  </p>
                </div>
              </div>
              
              <button className="mt-6 w-full border border-white/10 py-4 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 hover:border-brand hover:text-brand transition-colors">
                Book Consultation
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
