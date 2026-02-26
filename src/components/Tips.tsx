import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const tips = [
  'Drink at least 8 glasses of water a day.',
  'Fill half your plate with fruits and vegetables.',
  'Choose whole grains over refined grains.',
  'Include a source of protein in every meal.',
  'Limit added sugars and saturated fats.',
  'Eat mindfully and listen to your body\'s hunger cues.',
  'Plan your meals ahead of time to avoid unhealthy choices.',
  'Don\'t skip meals, especially breakfast.',
];

export function Tips() {
  return (
    <section className="py-24 sm:py-32 bg-white/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-4xl font-serif font-medium tracking-tight text-sage-900 sm:text-5xl">Healthy Habits</h2>
          <p className="mt-6 text-lg leading-8 text-sage-600 font-light">
            Small changes can lead to big results. Incorporate these simple habits into your daily routine for a healthier lifestyle.
          </p>
        </div>
        <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 text-base leading-7 text-sage-600 font-light sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
          {tips.map((tip, index) => (
            <motion.div
              key={tip}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-9"
            >
              <dt className="inline font-semibold text-sage-900">
                <CheckCircle2 className="absolute left-1 top-1 h-5 w-5 text-mint-600" aria-hidden="true" />
              </dt>{' '}
              <dd className="inline">{tip}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
