import { Leaf } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-sage-900 py-12 text-sage-400">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col items-center">
        <div className="flex items-center gap-2 text-mint-500 font-medium tracking-wide uppercase text-sm mb-4">
          <Leaf className="w-5 h-5" />
          <span>NutriAware</span>
        </div>
        <p className="text-sm text-center max-w-md">
          Empowering you to make healthier choices through nutrition awareness and AI-driven insights.
        </p>
        <div className="mt-8 border-t border-sage-800 pt-8 w-full text-center text-xs">
          &copy; {new Date().getFullYear()} NutriAware. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
