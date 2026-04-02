'use client';

import React from 'react';
import { 
  Zap,
  Droplet,
  Flame,
  Heart,
  Lightbulb,
  Moon,
  Footprints,
  Smile,
  Utensils,
  Pill,
  Dumbbell,
  Play,
  Check,
  Sparkles
} from 'lucide-react';

export default function DailyTracker() {
  return (
    <div className="w-full bg-[#FBFCFC] min-h-[calc(100vh-80px)] font-sans text-slate-800 p-6 md:p-10">
      
      <div className="flex justify-between items-end mb-10">
        <div>
           <h2 className="text-3xl font-black text-slate-900 tracking-tight">Daily Progress</h2>
           <p className="text-slate-500 font-medium mt-1">Monday, June 12th</p>
        </div>
        <div className="bg-[#ede9fe] text-[#6d28d9] font-bold text-xs px-4 py-2 rounded-lg flex items-center gap-2 tracking-wide hidden sm:flex">
          <Zap className="w-4 h-4 fill-current" /> GOAL ORIENTED
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Center Column: Gauges, Charts, Stats */}
        <div className="xl:col-span-2 flex flex-col gap-6">
           
           {/* Progress Gauges Row */}
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Water Intake */}
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col items-center relative hover:shadow-md transition-shadow">
                 <div className="w-full flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hydration</span>
                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-[#7C3AED]">
                      <Droplet className="w-4 h-4" />
                    </div>
                 </div>
                 <h3 className="text-lg font-bold text-slate-800 mb-6">Water Intake</h3>
                 
                 <div className="relative w-40 h-40 flex items-center justify-center mb-8">
                   <svg viewBox="0 0 36 36" className="absolute w-full h-full transform -rotate-90">
                     <path strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="3.5" />
                     <path strokeDasharray="71, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" className="drop-shadow-md" />
                   </svg>
                   <div className="text-center">
                     <span className="text-3xl font-black text-slate-800 block leading-none">2.5</span>
                     <span className="text-[10px] text-slate-500 font-semibold block mt-1">/ 3.5 Liters</span>
                   </div>
                 </div>

                 <div className="w-full flex justify-between items-center text-xs font-semibold px-2">
                   <span className="text-slate-500">71% Daily Goal</span>
                   <span className="text-[#3b82f6] font-bold">+500ml Needed</span>
                 </div>
              </div>

              {/* Energy Budget */}
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col items-center relative hover:shadow-md transition-shadow">
                 <div className="w-full flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Calories</span>
                    <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-[#F97316]">
                      <Flame className="w-4 h-4 fill-current" />
                    </div>
                 </div>
                 <h3 className="text-lg font-bold text-slate-800 mb-6">Energy Budget</h3>
                 
                 <div className="relative w-40 h-40 flex items-center justify-center mb-8">
                   <svg viewBox="0 0 36 36" className="absolute w-full h-full transform rotate-[130deg]">
                     <path strokeDasharray="75, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" strokeWidth="3.5" strokeLinecap="round" />
                     <path strokeDasharray="60, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" className="drop-shadow-md" />
                   </svg>
                   <div className="text-center">
                     <span className="text-3xl font-black text-slate-800 block leading-none">1850</span>
                     <span className="text-[10px] text-slate-500 font-semibold block mt-1">/ 2450 kcal</span>
                   </div>
                 </div>

                 <div className="w-full flex justify-between items-center text-xs font-semibold px-2">
                   <span className="text-slate-500">75% Daily Goal</span>
                   <span className="text-[#F97316] font-bold">600 kcal Left</span>
                 </div>
              </div>
           </div>

           {/* Mini Charts Row */}
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Heart Rate */}
              <div className="bg-[#f4f4f5] rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-48 border border-slate-200/50">
                 <div className="flex justify-between items-start z-10 w-full">
                   <div>
                     <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Heart Rate (BPM)</span>
                     <span className="text-2xl font-black text-slate-800">72 <span className="text-[10px] text-slate-500 font-bold ml-1 relative -top-1">Avg</span></span>
                   </div>
                   <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                 </div>
                 <div className="absolute bottom-0 left-0 w-full h-[60%] flex items-end justify-between px-6 pb-4 opacity-80 gap-1.5 z-0">
                    {[30,45,60,75,40,65,55,50,45].map((h, i) => (
                       <div key={i} className={`w-full rounded-t-sm ${i === 3 ? 'bg-[#4f46e5]' : 'bg-[#818cf8]'}`} style={{ height: `${h}%` }}></div>
                    ))}
                 </div>
              </div>

              {/* Energy Levels */}
              <div className="bg-[#f4f4f5] rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-48 border border-slate-200/50">
                 <div className="flex justify-between items-start z-10 w-full">
                   <div>
                     <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Energy Levels</span>
                     <span className="text-2xl font-black text-slate-800">High <span className="text-[10px] text-slate-500 font-bold ml-1 relative -top-1">Status</span></span>
                   </div>
                   <Lightbulb className="w-5 h-5 text-blue-700 fill-blue-700" />
                 </div>
                 <div className="absolute bottom-4 left-6 right-6 h-16 pointer-events-none">
                    <svg className="w-full h-full text-blue-700 stroke-current drop-shadow-md" preserveAspectRatio="none" viewBox="0 0 100 40" fill="none">
                       <path d="M0,35 Q10,15 25,25 T50,15 T75,5 T100,20" strokeWidth="2.5" strokeLinecap="round" />
                       <circle cx="100" cy="20" r="2" className="fill-current" />
                    </svg>
                 </div>
              </div>
           </div>

           {/* Bottom Stats Row */}
           <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
             {/* Sleep */}
             <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex items-center justify-center gap-4 text-center group hover:border-purple-200 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#ede9fe] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Moon className="w-6 h-6 text-[#1e1b4b] fill-current" />
                </div>
                <div className="text-left leading-tight">
                   <span className="text-xs font-bold text-[#3b2d71] block">Sleep Quality</span>
                   <span className="text-xl font-black text-slate-800 block mt-1 tracking-tight">7h 45m</span>
                   <span className="text-[9px] font-bold text-emerald-500 block mt-1 leading-none">+12% vs last week</span>
                </div>
             </div>
             
             {/* Steps */}
             <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-row items-center justify-center gap-4 text-center group hover:border-blue-200 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#dbeafe] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform text-[#1e3a8a]">
                  <Footprints className="w-6 h-6 fill-current -rotate-12" />
                </div>
                <div className="text-left leading-tight">
                   <span className="text-xs font-bold text-[#3b2d71] block">Step Count</span>
                   <span className="text-xl font-black text-slate-800 block mt-1 tracking-tight">8,432</span>
                   <span className="text-[9px] font-bold text-slate-400 block mt-1 leading-none">Goal: 10,000</span>
                </div>
             </div>

             {/* Stress */}
             <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-row items-center justify-center gap-4 text-center group hover:border-orange-200 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#ffedd5] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform text-[#431407]">
                   <Smile className="w-6 h-6 fill-current" />
                </div>
                <div className="text-left leading-tight">
                   <span className="text-xs font-bold text-[#3b2d71] block">Stress Index</span>
                   <span className="text-xl font-black text-slate-800 block mt-1 tracking-tight">Low</span>
                   <span className="text-[9px] font-bold text-emerald-500 block mt-1 leading-none">Optimal Range</span>
                </div>
             </div>
           </div>

        </div>

        {/* Right Column: AI Tasks Timeline */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 flex flex-col relative h-[860px]">
           <div className="flex justify-between items-center mb-8 pr-2 z-10">
             <h2 className="text-xl font-bold text-slate-900">Today's AI Tasks</h2>
             <Sparkles className="w-5 h-5 text-[#7C3AED]" />
           </div>

           <div className="relative flex-1">
             <div className="absolute top-8 bottom-32 left-[19px] w-[2px] bg-slate-200/60 -z-0"></div>
             <div className="absolute bottom-16 top-[calc(100%-8rem)] left-[19px] w-[2px] border-l-2 border-dotted border-slate-300 -z-0"></div>

             {/* Task 1: Meal (Completed) */}
             <div className="flex gap-6 mb-10 relative z-10">
               <div className="w-10 h-10 rounded-full bg-white border border-[#e0e7ff] shadow-sm text-[#7C3AED] flex items-center justify-center flex-shrink-0 relative z-10 select-none">
                 <Utensils className="w-4 h-4" />
               </div>
               <div className="flex-1 mt-1 pr-6">
                 <div className="flex justify-between items-center mb-1">
                   <span className="text-[10px] font-extrabold text-[#7C3AED] tracking-widest uppercase">08:30 AM</span>
                   <div className="w-4 h-4 rounded-full bg-slate-200 text-slate-100 flex items-center justify-center">
                     <Check className="w-3 h-3" />
                   </div>
                 </div>
                 <h4 className="text-[15px] font-bold text-[#3730a3] leading-tight mb-1.5">Meal 1<br/>(Breakfast)</h4>
                 <p className="text-[11px] text-slate-500 leading-relaxed font-medium mb-3">
                    Oatmeal with blueberries & flax seeds. Rich in antioxidants.
                 </p>
                 <div className="flex gap-2">
                   <span className="bg-[#eff6ff] text-[#3b82f6] text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wide">
                      Carbs 45g
                   </span>
                   <span className="bg-[#ede9fe] text-[#7C3AED] text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wide">
                      Fiber 8g
                   </span>
                 </div>
               </div>
             </div>

             {/* Task 2: Medication (Completed) */}
             <div className="flex gap-6 mb-10 relative z-10">
               <div className="w-10 h-10 rounded-full bg-white border border-red-100 shadow-sm text-red-500 flex items-center justify-center flex-shrink-0 relative z-10 select-none">
                 <Pill className="w-4 h-4" />
               </div>
               <div className="flex-1 mt-1 pr-6">
                 <div className="flex justify-between items-center mb-1">
                   <span className="text-[10px] font-extrabold text-red-500 tracking-widest uppercase">10:00 AM</span>
                   <div className="w-4 h-4 rounded-full bg-[#7C3AED] text-white flex items-center justify-center">
                     <Check className="w-3 h-3" />
                   </div>
                 </div>
                 <h4 className="text-[15px] font-bold text-[#3730a3] leading-tight mb-1.5">Medications</h4>
                 <p className="text-[11px] text-slate-500 leading-relaxed font-medium mb-3">
                    Iron Supplement (Ferrous Fumarate) with Vitamin C for absorption.
                 </p>
                 <span className="bg-[#fee2e2] text-red-600 text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wide inline-block">
                    MANDATORY
                 </span>
               </div>
             </div>

             {/* Task 3: Rehab (Pending/In-Progress) */}
             <div className="flex gap-6 mb-10 relative z-10">
               <div className="w-10 h-10 rounded-full bg-white border border-orange-100 shadow-sm text-orange-500 flex items-center justify-center flex-shrink-0 relative z-10 select-none">
                 <Dumbbell className="w-4 h-4" />
               </div>
               <div className="flex-1 mt-1 pr-2 relative">
                 <div className="flex justify-between items-center mb-1">
                   <span className="text-[10px] font-extrabold text-orange-500 tracking-widest uppercase">05:30 PM</span>
                 </div>
                 <h4 className="text-[15px] font-bold text-[#3730a3] leading-tight mb-1.5">Daily Workout</h4>
                 <p className="text-[11px] text-slate-500 leading-relaxed font-medium mb-3 pr-4">
                    30min Mobility & Strength. Focus on posterior chain flexibility.
                 </p>
                 
                 <div className="w-full h-24 rounded-2xl bg-slate-200 mt-2 relative overflow-hidden group cursor-pointer border border-[#e0e7ff]">
                    <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80" alt="Workout Video" className="w-full h-full object-cover filter grayscale mix-blend-multiply opacity-50 transition-opacity group-hover:opacity-70" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-10 h-10 rounded-full bg-[#7C3AED]/90 flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 transition-transform">
                          <Play className="w-4 h-4 ml-1 fill-current" />
                       </div>
                    </div>
                 </div>
                 
                 <div className="absolute -right-4 -bottom-6 w-12 h-12 bg-[#5B4EFA] hover:bg-[#4a3ecc] cursor-pointer rounded-full shadow-lg flex items-center justify-center text-white transition-transform hover:scale-105">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 max-w-[20px]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                       <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                 </div>
               </div>
             </div>

           </div>

           <div className="mt-auto bg-[#F8FAFC] border border-[#e2e8f0] rounded-2xl p-4 flex gap-3 z-10 hover:border-slate-300 transition-colors">
             <div className="mt-1">
               <Lightbulb className="w-4 h-4 text-[#3b82f6] fill-blue-200" />
             </div>
             <p className="text-[10px] text-slate-600 font-semibold leading-relaxed tracking-wide">
               AI Suggestion: Drink more water now to meet your hydration goal before dinner.
             </p>
           </div>
        </div>
        
      </div>
    </div>
  );
}