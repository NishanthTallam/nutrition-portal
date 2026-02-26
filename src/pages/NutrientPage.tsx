import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { nutrientsData } from '../data/nutrients';
import { Footer } from '../components/Footer';

export function NutrientPage() {
  const { id } = useParams<{ id: string }>();
  const nutrient = id ? nutrientsData[id] : null;

  if (!nutrient) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-transparent text-sage-900">
        <h1 className="text-4xl font-bold mb-4">Nutrient Not Found</h1>
        <Link to="/" className="text-mint-600 hover:text-mint-500 font-medium flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-sage-900 font-sans selection:bg-mint-200 selection:text-mint-900 flex flex-col">
      <main className="flex-grow">
        <div className="bg-white/80 backdrop-blur-sm border-b border-sage-200">
          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-sage-500 hover:text-sage-900 transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            
            <div className="flex items-center gap-4">
              <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${nutrient.bg}`}>
                <nutrient.icon className={`h-8 w-8 ${nutrient.color}`} aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-5xl font-serif font-medium tracking-tight text-sage-900 sm:text-7xl">
                  {nutrient.name}
                </h1>
                <p className="mt-4 text-xl text-sage-600 max-w-2xl font-light">
                  {nutrient.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Dos Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white/40 backdrop-blur-xl rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60"
            >
              <h2 className="text-2xl font-serif font-medium text-sage-900 mb-8 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-mint-600" />
                How to use {nutrient.name.toLowerCase()}
              </h2>
              <ul className="space-y-5">
                {nutrient.dos.map((item, index) => (
                  <li key={index} className="flex gap-4 text-sage-600 font-light">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-mint-500 mt-2.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Don'ts Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white/40 backdrop-blur-xl rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60"
            >
              <h2 className="text-2xl font-serif font-medium text-sage-900 mb-8 flex items-center gap-3">
                <XCircle className="w-6 h-6 text-red-500" />
                What to avoid
              </h2>
              <ul className="space-y-5">
                {nutrient.donts.map((item, index) => (
                  <li key={index} className="flex gap-4 text-sage-600 font-light">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-red-400 mt-2.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
