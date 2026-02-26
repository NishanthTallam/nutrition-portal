import { useState } from 'react';
import { motion } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { Loader2, Search, Utensils, AlertCircle, Sparkles } from 'lucide-react';
import Markdown from 'react-markdown';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export function MealAnalyzer() {
  const [meal, setMeal] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!meal.trim()) return;

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const prompt = `Analyze the following meal for its nutritional value: "${meal}". 
      Provide a brief, easy-to-understand breakdown of its macronutrients (carbs, proteins, fats), 
      any notable micronutrients, and a quick health tip regarding this meal. 
      Format the response cleanly with bullet points or short paragraphs.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setAnalysis(response.text || 'Could not analyze the meal.');
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the meal. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="analyzer" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1498837167922-41c53bbf0726?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center opacity-20" aria-hidden="true" />
      <div className="absolute inset-0 bg-sage-200/70 backdrop-blur-md" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-xs font-semibold leading-7 text-mint-700 uppercase tracking-widest">AI Assistant</h2>
          <p className="mt-2 text-4xl font-serif font-medium tracking-tight text-sage-900 sm:text-5xl">
            Meal Analyzer
          </p>
          <p className="mt-6 text-lg leading-8 text-sage-600 font-light">
            Curious about what you're eating? Describe your meal below, and our AI will give you a quick nutritional breakdown.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20">
          <form onSubmit={handleAnalyze} className="relative flex items-center">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <Utensils className="h-5 w-5 text-sage-400" aria-hidden="true" />
            </div>
            <input
              type="text"
              name="meal"
              id="meal"
              value={meal}
              onChange={(e) => setMeal(e.target.value)}
              className="block w-full rounded-full border border-white/60 py-5 pl-14 pr-36 text-sage-900 shadow-[0_8px_30px_rgb(0,0,0,0.04)] placeholder:text-sage-400 focus:ring-2 focus:ring-inset focus:ring-mint-500 sm:text-base bg-white/50 backdrop-blur-xl transition-all"
              placeholder="e.g., 2 scrambled eggs with spinach and whole wheat toast"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !meal.trim()}
              className="absolute right-2 top-2 bottom-2 rounded-full bg-mint-600 px-8 py-2 text-sm font-semibold text-white shadow-sm hover:bg-mint-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all uppercase tracking-wider"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              Analyze
            </button>
          </form>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-2xl bg-red-50 p-4 flex items-start gap-3 text-red-800"
            >
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </motion.div>
          )}

          {analysis && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 rounded-3xl bg-white/40 backdrop-blur-xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 text-left"
            >
              <h3 className="text-xl font-serif font-medium text-sage-900 mb-6 flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-mint-600" />
                Nutritional Breakdown
              </h3>
              <div className="prose prose-sage prose-mint max-w-none text-sage-600 font-light leading-relaxed">
                <Markdown>{analysis}</Markdown>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
