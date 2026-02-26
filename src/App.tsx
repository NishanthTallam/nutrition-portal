/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { NutrientPage } from './pages/NutrientPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-mint-100 via-sage-50 to-sage-200 text-sage-900 font-sans selection:bg-mint-300 selection:text-mint-900 relative z-0">
        <div 
          className="fixed inset-0 z-[-2] opacity-15 bg-[url('https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center bg-fixed mix-blend-multiply" 
          aria-hidden="true"
        />
        
        {/* Decorative floating nutrition pictures - elegant soft orbs */}
        <div className="fixed top-10 right-[5%] z-[-1] opacity-20 w-[30rem] h-[30rem] rounded-full overflow-hidden blur-[80px] shadow-2xl mix-blend-multiply hidden lg:block">
          <img src="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=600&auto=format&fit=crop" alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="fixed bottom-20 left-[5%] z-[-1] opacity-20 w-[35rem] h-[35rem] rounded-full overflow-hidden blur-[100px] shadow-2xl mix-blend-multiply hidden lg:block">
          <img src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=600&auto=format&fit=crop" alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="fixed top-1/2 right-[30%] z-[-1] opacity-15 w-[25rem] h-[25rem] rounded-full overflow-hidden blur-[60px] shadow-2xl mix-blend-multiply hidden xl:block">
          <img src="https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?q=80&w=600&auto=format&fit=crop" alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nutrient/:id" element={<NutrientPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
