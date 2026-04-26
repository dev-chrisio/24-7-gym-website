import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '49',
    period: 'monthly',
    features: ['24/7 Access', 'Basic Equipment', 'Mobil App Access', 'Locker Room Use'],
    recommended: false,
  },
  {
    name: 'Pro',
    price: '89',
    period: 'monthly',
    features: ['All Starter Features', 'All Group Classes', '1 PT Session / Mo', 'Sauna & Recovery'],
    recommended: true,
  },
  {
    name: 'Elite',
    price: '149',
    period: 'monthly',
    features: ['All Pro Features', 'Unlimited PT sessions', 'Nutrition Coaching', 'Guest Passes'],
    recommended: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-surface-muted relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20">
          <h2 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter text-center">
            Membership <span className="text-brand">Plans</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`p-10 rounded-none border-2 flex flex-col ${
                plan.recommended 
                  ? 'bg-brand border-brand text-black scale-105 z-10 shadow-2xl shadow-brand/30' 
                  : 'bg-surface border-white/10 text-white'
              }`}
            >
              <div className="mb-8">
                <span className={`text-[10px] uppercase font-black tracking-[0.3em] ${plan.recommended ? 'text-black/60' : 'text-gray-500'}`}>
                  {plan.name} Plan
                </span>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-6xl font-black uppercase italic tracking-tighter">${plan.price}</span>
                  <span className={plan.recommended ? 'text-black/60 font-bold' : 'text-gray-500 font-bold'}>/{plan.period}</span>
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-10">
                {plan.features.map(feature => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check size={16} className={plan.recommended ? 'text-black' : 'text-brand'} />
                    <span className="text-sm font-bold uppercase tracking-tight">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-5 rounded-none font-black uppercase tracking-widest transition-transform active:scale-95 ${
                plan.recommended 
                  ? 'bg-black text-white hover:bg-black/90' 
                  : 'bg-brand text-black hover:bg-brand/90'
              }`}>
                Become a Member
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
