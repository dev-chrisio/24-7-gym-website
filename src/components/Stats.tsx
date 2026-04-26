import { motion } from 'motion/react';

const stats = [
  { label: 'Active Members', value: '5K+' },
  { label: 'Certified Trainers', value: '45+' },
  { label: 'Locations', value: '12' },
  { label: 'Weekly Classes', value: '120+' },
];

export default function Stats() {
  return (
    <section className="py-20 border-y border-white/5 bg-surface-muted">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center md:text-left"
            >
              <div className="text-5xl md:text-6xl font-black text-brand mb-2 italic uppercase">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] font-black text-white/40">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
