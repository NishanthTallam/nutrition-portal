import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { nutrientsData } from '../data/nutrients';

export function Nutrients() {
  const nutrients = Object.values(nutrientsData);

  return (
    <section id="nutrients" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center opacity-20" aria-hidden="true" />
      <div className="absolute inset-0 bg-white/70 backdrop-blur-md" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-xs font-semibold leading-7 text-mint-700 uppercase tracking-widest">The Basics</h2>
          <p className="mt-2 text-4xl font-serif font-medium tracking-tight text-sage-900 sm:text-5xl">
            Essential Nutrients
          </p>
          <p className="mt-6 text-lg leading-8 text-sage-600 font-light">
            A balanced diet consists of macronutrients (needed in large amounts) and micronutrients (needed in smaller amounts).
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {nutrients.map((nutrient, index) => (
              <motion.div
                key={nutrient.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col rounded-3xl bg-white/40 backdrop-blur-xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 hover:bg-white/60 transition-all"
              >
                <dt className="flex items-center gap-x-4 text-xl font-serif font-medium leading-7 text-sage-900">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${nutrient.bg}`}>
                    <nutrient.icon className={`h-6 w-6 ${nutrient.color}`} aria-hidden="true" />
                  </div>
                  {nutrient.name}
                </dt>
                <dd className="mt-6 flex flex-auto flex-col text-base leading-7 text-sage-600 font-light">
                  <p className="flex-auto">{nutrient.description}</p>
                  <div className="mt-8">
                    <Link
                      to={`/nutrient/${nutrient.id}`}
                      className="text-sm font-semibold leading-6 text-mint-700 hover:text-mint-600 flex items-center gap-2 uppercase tracking-wider"
                    >
                      Learn more <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
