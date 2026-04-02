'use client';

import React, { useState, useEffect } from 'react';
import { 
  Flame,
  Activity,
  Sparkles,
  Droplet,
  Info,
  Calendar,
  Settings,
  ChevronRight,
  Play,
  Clock,
  AlertTriangle,
  Pill
} from 'lucide-react';

export default function DietWorkoutPlanner() {
  const [reportText, setReportText] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setReportText(sessionStorage.getItem('reportText'));
    }
  }, []);

  return (
    <div className="w-full bg-[#fbfcfc] min-h-screen text-gray-900 font-sans p-4 md:p-8">
      
      {/* Top Header */}
      <header className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <h1 className="text-2xl font-bold text-teal-800">AI Clinical Daily Planner</h1>
        <div className="w-full md:w-80">
           <div className="bg-gray-100 rounded-full px-4 py-2 flex items-center text-sm">
             <span className="text-gray-400 mr-2">🔍</span>
             <input type="text" placeholder="Search protocol..." className="bg-transparent outline-none w-full text-gray-600 placeholder-gray-400" />
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Middle Column (Core Content) */}
        <div className="xl:col-span-8 flex flex-col gap-8">
          
          {/* Protocol Header */}
          <div>
            <h2 className="text-lg font-bold">
              Metabolic Protocol: <span className="text-teal-700">Day 14</span>
            </h2>
            <p className="text-gray-600 mt-2 text-sm leading-relaxed max-w-3xl">
              Based on your recent pathology results, today focus on iron bioavailability and inflammatory suppression. Your AI has adjusted macros to compensate for lower morning recovery scores.
            </p>
          </div>

          {/* Daily Meal Plan */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Daily Meal Plan</h3>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 transition-colors border border-gray-200">
                <span>🛒</span> Grocery List
              </button>
            </div>
            <p className="text-[10px] text-gray-400 italic">Clinical path-matched nutrition</p>

            <div className="grid gap-4">
              {/* Breakfast */}
              <div className="bg-[#f8f9fa] border border-gray-100 rounded-2xl p-4 flex gap-4 shadow-sm items-center">
                 <div className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1511690655811-19ce9f4305ba?w=400&q=80" alt="Smoothie Bowl" className="w-full h-full object-cover" />
                 </div>
                 <div className="flex-1">
                   <div className="flex justify-between items-center mb-1">
                     <span className="text-[10px] font-bold text-teal-700 tracking-wider">BREAKFAST • 08:30 AM</span>
                     <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Info className="w-3 h-3" /> Brain Support
                     </span>
                   </div>
                   <h4 className="font-bold text-lg">Chia & Berry Omega Bowl</h4>
                   <p className="text-xs text-gray-500 mt-1 mb-3">High Omega-3 fats to counteract morning cortical oxidative stress.</p>
                   <div className="text-[10px] font-semibold text-gray-600 flex gap-4">
                     <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-orange-500" /> 380 KCAL</span>
                     <span>P: 12G | C: 45G | F: 18G</span>
                   </div>
                 </div>
              </div>

              {/* Lunch */}
              <div className="bg-[#f8f9fa] border border-gray-100 rounded-2xl p-4 flex gap-4 shadow-sm items-center">
                 <div className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0 border border-gray-200">
                    <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80" alt="Salad" className="w-full h-full object-cover" />
                 </div>
                 <div className="flex-1">
                   <div className="flex justify-between items-center mb-1">
                     <span className="text-[10px] font-bold text-teal-700 tracking-wider">LUNCH • 1:00 PM</span>
                     <span className="bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Droplet className="w-3 h-3" /> Iron Booster
                     </span>
                   </div>
                   <h4 className="font-bold text-lg">Iron-Rich Spinach & Feta Salad</h4>
                   <p className="text-xs text-gray-500 mt-1 mb-3">Matches: Low Hemoglobin (12.1 g/dL) in your last blood report.</p>
                   <div className="text-[10px] font-semibold text-gray-600 flex gap-4">
                     <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-orange-500" /> 420 KCAL</span>
                     <span>P: 22G | C: 18G | F: 34G</span>
                   </div>
                 </div>
              </div>

              {/* Dinner */}
              <div className="bg-[#f2f8f6] border border-teal-100 rounded-2xl p-4 flex gap-4 shadow-md items-center relative overflow-hidden">
                 <div className="absolute right-0 top-0 h-full w-1 bg-teal-500" />
                 <div className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0 border border-gray-200">
                    <img src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80" alt="Salmon" className="w-full h-full object-cover" />
                 </div>
                 <div className="flex-1">
                   <div className="flex justify-between items-center mb-1">
                     <span className="text-[10px] font-bold text-teal-700 tracking-wider">DINNER • 07:30 PM</span>
                     <div className="flex items-center gap-2">
                       <span className="text-[#0d9488] text-[9px] font-bold border border-[#0d9488] px-1.5 py-0.5 rounded flex items-center gap-1 bg-white">
                          <Sparkles className="w-2.5 h-2.5" /> AI ADJUSTED
                       </span>
                       <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Inflammation Control
                       </span>
                     </div>
                   </div>
                   <h4 className="font-bold text-lg">Salmon with Wild Rice & Asparagus</h4>
                   <p className="text-xs text-gray-600 mt-1 mb-3 font-medium">Wild rice portion increased to help restore glycogen after low energy...</p>
                   <div className="text-[10px] font-semibold text-gray-600 flex gap-4">
                     <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-orange-500" /> 640 KCAL</span>
                     <span>P: 38G | C: 52G | F: 22G</span>
                   </div>
                 </div>
              </div>

            </div>
          </div>

          {/* Total Daily Macro Allocation */}
          <div className="bg-[#f8f9fa] border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">Total Daily Macro Allocation</h3>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">2,450 KCAL TARGET</span>
            </div>
            
            <div className="grid grid-cols-3 gap-6">
               {/* Protein */}
               <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-xs font-bold text-gray-800">Proteins</span>
                    <span className="text-[10px] font-bold text-teal-800">165g / 180g</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-600 w-[90%]" />
                  </div>
                  <p className="text-[9px] text-gray-400 italic mt-2 leading-tight">Essential for Lean Mass Retention</p>
               </div>

               {/* Carbs */}
               <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-xs font-bold text-gray-800">Carbohydrates</span>
                    <span className="text-[10px] font-bold text-blue-700">210g / 240g</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-blue-600 w-[87%]" />
                  </div>
                  <p className="text-[9px] text-gray-500 italic mt-2 leading-tight">Increased: +30g Energy Offset</p>
               </div>

               {/* Fats */}
               <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-xs font-bold text-gray-800">Healthy Fats</span>
                    <span className="text-[10px] font-bold text-gray-600">65g / 75g</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-500 w-[85%]" />
                  </div>
                  <p className="text-[9px] text-gray-400 italic mt-2 leading-tight">Hormonal Balance Support</p>
               </div>
            </div>
          </div>

          {/* Workout Protocol */}
          <div className="bg-[#f4f7f6] border border-teal-100 rounded-3xl p-6 shadow-sm relative overflow-hidden">
            <div className="absolute right-0 top-0 bg-teal-100/50 text-teal-800 px-4 py-2 rounded-bl-xl font-bold flex flex-col items-center">
               <span className="text-xl">35 min</span>
               <span className="text-[8px] uppercase tracking-widest">ADJUSTED DURATION</span>
            </div>

            <div className="mb-6">
              <span className="bg-teal-700 text-white text-[9px] font-bold px-2 py-0.5 rounded tracking-widest uppercase mb-2 inline-block">RECOMMENDED PROTOCOL</span>
              <p className="text-xs text-gray-500 font-medium inline-block ml-3">• Based on Recovery 88%</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">Mobility & Core Recovery</h3>
            </div>

            <div className="bg-red-50/80 border border-red-100 rounded-xl p-4 flex gap-3 items-start mb-6">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <p className="text-xs text-gray-700 leading-relaxed font-medium">
                 <span className="font-bold text-red-700">Adjustment:</span> Intensity reduced to 1/3 volume to manage inflammatory markers detected in yesterday\'s sync.
              </p>
            </div>

            <div className="space-y-3 mb-8">
              {/* Ex 1 */}
              <div className="bg-white rounded-xl p-3 px-5 flex items-center justify-between border border-gray-100 shadow-sm cursor-pointer hover:border-teal-300 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-teal-800 border border-gray-200">01</div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">Dynamic Hip Opening</h4>
                    <p className="text-[10px] font-semibold text-gray-500 mt-0.5">2 sets • 10 reps <span className="text-red-500 ml-1">(Reduced)</span></p>
                  </div>
                </div>
                <div className="text-gray-300">=</div>
              </div>

               {/* Ex 2 */}
              <div className="bg-white rounded-xl p-3 px-5 flex items-center justify-between border border-gray-100 shadow-sm cursor-pointer hover:border-teal-300 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-teal-800 border border-gray-200">02</div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">Hollow Body Holds</h4>
                    <p className="text-[10px] font-semibold text-gray-500 mt-0.5">3 sets • 30 seconds <span className="text-red-500 ml-1">(Reduced)</span></p>
                  </div>
                </div>
                <div className="text-gray-300">=</div>
              </div>
            </div>

            <button className="w-full bg-[#0d9488] hover:bg-[#0f766e] text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md">
               <Play className="w-4 h-4 fill-current ml-1" /> Start Session
            </button>
          </div>

        </div>

        {/* Right Column (Vital Widgets) */}
        <div className="xl:col-span-4 flex flex-col gap-6">
          
          {/* Current Status Card */}
          <div className="bg-[#efefef] border border-gray-200 rounded-3xl p-6 relative">
            <div className="absolute right-4 top-4 bg-teal-100 text-teal-800 text-[9px] font-bold px-2 py-0.5 rounded tracking-widest uppercase">AI ACTIVE</div>
            <h3 className="text-xs font-bold text-gray-500 tracking-widest uppercase mb-6">CURRENT STATUS</h3>
            
            <div className="flex justify-between items-center mb-6 px-2">
               <div className="flex flex-col items-center opacity-40 grayscale">
                 <span className="text-2xl mb-1 mt-2">😖</span>
                 <span className="text-[9px] font-bold text-gray-400">1</span>
               </div>
               <div className="flex flex-col items-center bg-white shadow-md border border-gray-100 px-4 py-3 rounded-2xl transform scale-110 z-10">
                 <span className="text-3xl mb-1">😐</span>
                 <span className="text-[10px] font-bold text-teal-800">Low Energy</span>
               </div>
               <div className="flex flex-col items-center opacity-40 grayscale">
                 <span className="text-2xl mb-1 mt-2">🙂</span>
                 <span className="text-[9px] font-bold text-gray-400">4</span>
               </div>
                <div className="flex flex-col items-center opacity-40 grayscale">
                 <span className="text-2xl mb-1 mt-2">🤩</span>
                 <span className="text-[9px] font-bold text-gray-400">5</span>
               </div>
            </div>

            <div className="bg-teal-50 border border-teal-100 rounded-xl p-3 flex gap-2 items-start shadow-inner">
               <Sparkles className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
               <p className="text-[10px] text-teal-900 leading-relaxed font-medium">
                 <span className="font-bold">AI Adjustment:</span> Low energy detected. Increasing complex carbs in dinner & reducing workout volume by 15%.
               </p>
            </div>
          </div>

          {/* Micro-Nutrients Tracker */}
          <div className="bg-[#f8f9fa] border border-gray-100 rounded-3xl p-6 shadow-sm">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold text-gray-900">Micro-Nutrients</h3>
                <span className="text-[9px] font-bold text-teal-600 uppercase tracking-widest">LIVE TRACK</span>
             </div>

             <div className="space-y-5">
               {/* D3 */}
               <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-gray-800">Vitamin D3</span>
                    <span className="text-[10px] font-bold text-teal-600">72%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 rounded-full">
                    <div className="h-full bg-teal-700 w-[72%] rounded-full" />
                  </div>
               </div>

                {/* B12 */}
               <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-gray-800">Vitamin B12</span>
                    <span className="text-[10px] font-bold text-blue-600">45%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 rounded-full">
                    <div className="h-full bg-blue-600 w-[45%] rounded-full" />
                  </div>
               </div>

                {/* Iron */}
               <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-gray-800">Iron (Ferritin)</span>
                    <span className="text-[10px] font-bold text-red-600">30%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 rounded-full">
                    <div className="h-full bg-red-600 w-[30%] rounded-full" />
                  </div>
               </div>
             </div>

             <button className="w-full mt-6 py-2.5 border border-gray-200 bg-white rounded-xl text-[9px] font-bold text-gray-500 uppercase tracking-widest hover:bg-gray-50 transition-colors">
               Full Micronutrient Report
             </button>
          </div>

          {/* Daily Checklist */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm relative overflow-hidden">
             <div className="flex justify-between items-center mb-5">
                <h3 className="text-sm font-bold text-gray-900">Daily Checklist</h3>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">4 / 7 DONE</span>
             </div>

             <div className="space-y-3">
               {/* Iron Tablet */}
               <div className="bg-[#fbfcfc] border border-gray-200 rounded-xl p-3 flex gap-3 items-center relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-200 rounded-l-xl" />
                  <div className="w-5 h-5 rounded border-2 border-gray-300 flex-shrink-0" />
                  <div className="flex-1 ml-1">
                    <h4 className="text-xs font-bold text-blue-800">Iron Tablet (65mg)</h4>
                    <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">Take with Lunch (Vitamin C aided)</p>
                  </div>
                  <span className="w-5 h-5 flex items-center justify-center bg-blue-100 rounded-md text-blue-700">
                    <Pill className="w-3 h-3" />
                  </span>
               </div>

                {/* Vitamin D3 */}
               <div className="bg-[#f0f4fd] border border-blue-100 rounded-xl p-3 flex gap-3 items-center">
                  <div className="w-5 h-5 rounded bg-blue-500 flex items-center justify-center flex-shrink-0">
                     <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-blue-600">Vitamin D3 (2000IU)</h4>
                    <p className="text-[9px] text-blue-400 mt-0.5 leading-tight">Morning dose completed</p>
                  </div>
                  <span className="w-5 h-5 flex items-center justify-center text-blue-300">
                    <span className="text-sm">☀️</span>
                  </span>
               </div>

                {/* Hydration */}
               <div className="bg-[#f2f8f6] border border-teal-100 rounded-xl p-3 flex gap-3 items-center relative">
                  <div className="w-5 h-5 rounded bg-teal-600 flex items-center justify-center flex-shrink-0">
                     <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-teal-800">Hydration (3.5L)</h4>
                    <p className="text-[9px] text-teal-600/70 mt-0.5 leading-tight">3.2L tracked via Hydrasync</p>
                  </div>
                  <div className="absolute right-[-10px] w-10 h-10 rounded-full bg-teal-700 flex items-center justify-center shadow-lg transform -translate-x-2 border-4 border-white cursor-pointer hover:scale-105 transition-transform">
                     <Sparkles className="w-4 h-4 text-white" />
                  </div>
               </div>

               {/* Heart Rate Sync */}
               <div className="bg-[#fbfcfc] border border-gray-200 rounded-xl p-3 flex gap-3 items-center">
                  <div className="w-5 h-5 rounded border-2 border-gray-300 flex-shrink-0" />
                  <div className="flex-1 ml-1">
                    <h4 className="text-xs font-bold text-gray-800">Heart Rate HRV Sync</h4>
                    <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">Sync wearable for evening update</p>
                  </div>
                  <span className="text-gray-400">⌚</span>
               </div>
             </div>
          </div>

          {/* Weekly Adherence & Insight */}
          <div className="bg-[#f8f9fa] border border-gray-100 rounded-3xl p-6 pb-2 shadow-sm text-center">
            <h3 className="text-sm font-bold text-gray-900 mb-1">Weekly Adherence</h3>
            <div className="h-28 flex items-end justify-center gap-2 mt-4 px-2">
              {/* Example Chart Bars */}
              <div className="w-full bg-teal-600/20 rounded-t-sm" style={{ height: '40%' }} />
              <div className="w-full bg-teal-600/30 rounded-t-sm" style={{ height: '60%' }} />
              <div className="w-full bg-teal-600/20 rounded-t-sm" style={{ height: '30%' }} />
              
              <div className="w-full relative flex items-end justify-center group" style={{ height: '80%' }}>
                 <div className="absolute -top-5 text-[8px] font-bold text-teal-800">Today</div>
                 <div className="w-full bg-teal-700 rounded-t-sm h-full" />
              </div>

              <div className="w-full bg-gray-200 rounded-t-sm" style={{ height: '10%' }} />
              <div className="w-full bg-gray-200 rounded-t-sm" style={{ height: '10%' }} />
              <div className="w-full bg-gray-200 rounded-t-sm" style={{ height: '10%' }} />
            </div>
            <div className="flex justify-between items-center px-4 mt-2 mb-4">
              <span className="text-[7px] font-bold text-gray-400">M</span>
              <span className="text-[7px] font-bold text-gray-400">T</span>
              <span className="text-[7px] font-bold text-gray-400">W</span>
              <span className="text-[7px] font-bold text-teal-800">T</span>
              <span className="text-[7px] font-bold text-gray-400">F</span>
              <span className="text-[7px] font-bold text-gray-400">S</span>
              <span className="text-[7px] font-bold text-gray-400">S</span>
            </div>
          </div>

          <div className="bg-[#006d64] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
             <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/10 rounded-full blur-2xl" />
             <h4 className="text-[9px] font-bold tracking-widest text-teal-100 uppercase mb-2">AI CLINICAL INSIGHT</h4>
             <p className="text-xs leading-relaxed font-medium">
               "Adding 10g of fiber to your lunch today (Chia seeds or Greens) will help stabilize the afternoon metabolic dip noted in your 7-day trend analysis."
             </p>
          </div>

        </div>

      </div>
    </div>
  );
}

function CheckCircle2(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}