import { motion } from 'motion/react';

const classes = [
  { name: 'HIIT Revolution', time: '60 MIN', intensity: 'High', image: '/workouts/hiit.png' },
  { name: 'Barbell Club', time: '90 MIN', intensity: 'Extreme', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop' },
  { name: 'Zen Strength', time: '45 MIN', intensity: 'Low', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop' },
  { name: 'Pure Cardio', time: '30 MIN', intensity: 'Medium', image: '/workouts/cardio.png' },
];

export default function Classes() {
  return (
    <section id="workouts" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter mb-6">
              Elite <span className="text-brand">Workouts</span>
            </h2>
            <p className="text-gray-400 text-lg uppercase font-bold tracking-widest">
              High Intensity • Low Ego
            </p>
          </div>
          <button className="text-brand font-black uppercase tracking-widest text-sm border-b-4 border-brand pb-2 hover:bg-brand hover:text-black transition-all px-4">
            Full Schedule
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((cls, i) => (
            <motion.div
              key={cls.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-[500px] overflow-hidden rounded-none border-l-4 border-brand"
            >
              <img 
                src={cls.image} 
                alt={cls.name}
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform">
                <div className="flex gap-2 mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-brand text-black">
                    {cls.intensity}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-white/20 backdrop-blur-sm">
                    {cls.time}
                  </span>
                </div>
                <h3 className="text-4xl font-black uppercase italic tracking-tighter text-white group-hover:text-brand transition-colors">
                  {cls.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
