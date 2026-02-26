import { motion } from 'motion/react';
import { ArrowRight, Leaf } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-32 sm:pt-32 sm:pb-40">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/vegetables/1920/1080')] bg-cover bg-center opacity-20" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-8 text-mint-700 font-semibold tracking-widest uppercase text-xs"
          >
            <Leaf className="w-5 h-5" />
            <span>Nutrition Awareness</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h1 className="text-6xl font-serif font-medium tracking-tight sm:text-8xl mb-8 text-sage-900 leading-[1.1]">
              Eat Better. <br />
              <span className="text-mint-700 italic">Live Healthier.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-xl leading-8 text-sage-600 max-w-xl font-light"
          >
            Understanding what you eat is the first step to a healthier life. 
            Discover the power of nutrients, build sustainable habits, and 
            analyze your meals with our AI-powered tools.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex items-center gap-x-6"
          >
            <a
              href="#analyzer"
              className="rounded-full border border-mint-600 bg-mint-600/10 px-8 py-4 text-sm font-semibold text-mint-800 shadow-sm hover:bg-mint-600 hover:text-white transition-all flex items-center gap-2 uppercase tracking-wider"
            >
              Analyze a Meal
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#nutrients" className="text-sm font-semibold leading-6 text-sage-900 hover:text-mint-700 transition-colors uppercase tracking-wider">
              Learn Basics <span aria-hidden="true">â</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
