import { motion } from 'motion/react';
import { Zap, Shield, Clock, Trophy, Users, Dumbbell } from 'lucide-react';

const features = [
  {
    title: '24/7 Elite Access',
    description: 'Work out on your terms. Our doors are open every minute of every day, providing ultimate flexibility for your schedule.',
    icon: Clock,
  },
  {
    title: 'Modern Equipment',
    description: 'Access top-tier strength and cardio equipment from industry leaders. We regularly update our inventory to stay at the cutting edge.',
    icon: Dumbbell,
  },
  {
    title: 'Expert Coaching',
    description: 'Our certified personal trainers provide tailored guidance, from foundational mechanics to elite performance programming.',
    icon: Trophy,
  },
  {
    title: 'Group Dynamics',
    description: 'Join a vibrant community in our high-energy group classes. From HIIT to Yoga, we have something for every fitness level.',
    icon: Users,
  },
  {
    title: 'Recovery Zone',
    description: 'Optimize your performance in our recovery suites featuring cryotherapy, saunas, and compression therapy equipment.',
    icon: Zap,
  },
  {
    title: 'Secure & Private',
    description: 'Train with peace of mind in our high-security facility. Private locker rooms and 24/7 surveillance ensure a safe environment.',
    icon: Shield,
  },
];

export default function Features() {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter mb-6"
          >
            Built for <span className="text-brand">Excellence</span>
          </motion.h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-lg uppercase tracking-widest font-bold">
            Never Closed • Always Grinding
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-10 bg-white/5 border-l-4 border-l-brand rounded-none border border-white/10 group transition-colors hover:bg-white/10"
            >
              <div className="w-12 h-12 bg-brand flex items-center justify-center mb-8">
                <feature.icon className="text-black" size={24} />
              </div>
              <h3 className="text-2xl font-black uppercase italic tracking-tight mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
