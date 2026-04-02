"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck,
  ShieldAlert,
  Moon,
  Utensils,
  Loader2
} from 'lucide-react';

export default function ReportAnalysis() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real application, you would fetch this from a state manager or an API
    // Since we redirected here from the file uploader, we check sessionStorage
    const storedData = sessionStorage.getItem('analyzedReport');
    
    if (storedData) {
      setData(JSON.parse(storedData));
      setLoading(false);
      // Optional: Clear it so refresh fetches default or shows empty state
      // sessionStorage.removeItem('analyzedReport'); 
    } else {
      // Fetch default mock data if landed directly without uploading
      const fetchDefaultData = async () => {
        try {
          // Simulate empty file upload hitting the mock analyzer route
          const emptyFormData = new FormData();
          emptyFormData.append('file', new Blob(["mock"], { type: "application/pdf" }), "mock.pdf");
          
          const res = await fetch('/api/analyze-report', { method: 'POST', body: emptyFormData });
          const json = await res.json();
          setData(json);
        } catch (error) {
          console.error("Failed to load default report analysis", error);
        } finally {
          setLoading(false);
        }
      };
      fetchDefaultData();
    }
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#fbfcfc] font-sans antialiased text-gray-900">
        <Sidebar />
        <main className="flex-1 md:ml-64 flex flex-col min-h-screen items-center justify-center">
           <Loader2 className="w-12 h-12 text-teal-700 animate-spin mb-4" />
           <p className="text-gray-500 font-medium">Extracting quantitative values and parsing clinical report...</p>
        </main>
      </div>
    );
  }

  if (!data) return null;

  const chartData = Array.isArray(data.nutrientLevels) 
    ? data.nutrientLevels.map((n: any) => ({
        name: n.name?.substring(0, 8),
        Level: parseFloat(n.value) || 0,
        fill: n.status === 'low' ? '#bfdbfe' : '#0f766e'
      }))
    : Object.entries(data.nutrientLevels || {}).map(([key, value]) => ({
        name: key.substring(0, 8),
        Level: value === 'optimal' ? 80 : 35,
        fill: value === 'optimal' ? '#0f766e' : '#bfdbfe'
      }));

  const totalGaps = data.gaps?.reduce((acc: number, gap: any) => acc + gap.percentage, 0) || 0;
  const pieData = data.gaps?.map((gap: any) => {
    let hex = gap.color?.includes('teal') ? '#0f766e' : gap.color?.includes('#c0dff8') ? '#c0dff8' : '#0b7a62';
    if(gap.color?.startsWith('#')) hex = gap.color;
    return {
      name: gap.name,
      value: gap.percentage,
      fill: hex
    }
  }) || [];
  pieData.push({ name: 'Optimal Range', value: 100 - totalGaps, fill: '#f4f6f8' });

  return (
    <div className="flex min-h-screen bg-[#fbfcfc] font-sans antialiased text-gray-900">
      <Sidebar />
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen w-full relative transition-all duration-300">
        <Navbar title="Report Analysis" />
        
        <div className="flex-1 px-4 sm:px-6 md:px-10 pb-20 max-w-[1200px] w-full mx-auto space-y-8">
          
          {/* Header Area */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="max-w-3xl">
              <h3 className="text-sm font-bold text-teal-700 tracking-wider uppercase mb-2">
                Latest Lab Results
              </h3>
              <h1 className="text-2xl font-extrabold text-gray-900 mb-2">
                Comprehensive Clinical Review
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed md:pr-10">
                {data.summary}
              </p>
            </div>
            
            <div className="bg-[#0b7a62] text-white rounded-2xl p-4 flex items-center gap-4 w-full md:w-auto shadow-lg flex-shrink-0">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-teal-100 uppercase tracking-wide">Health Score</p>
                <p className="text-2xl font-bold">{data.healthScore}/100</p>
              </div>
            </div>
          </div>

          {/* Charts Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Nutrient Levels</h2>
                  <p className="text-sm text-gray-500">Performance against healthy reference ranges</p>
                </div>
                <div className="flex gap-4 text-xs font-semibold text-gray-600">
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-teal-700"></span>Optimal</div>
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-blue-200"></span>Low</div>
                </div>
              </div>
              
              {/* Dynamic Recharts Bar Chart generated from mapped levels */}
              <div className="h-56 w-full flex flex-col items-center justify-center mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6B7280', fontWeight: 'bold' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} />
                    <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="Level" radius={[6, 6, 0, 0]} maxBarSize={40}>
                      {chartData.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center">
              <h2 className="text-lg font-bold text-gray-900 w-full mb-2">Key Gaps</h2>
              
              <div className="relative w-48 h-48 mb-2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      innerRadius={65}
                      outerRadius={85}
                      startAngle={90}
                      endAngle={450}
                      paddingAngle={3}
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', fontSize: '12px' }} />
                  </PieChart>
                </ResponsiveContainer>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-extrabold text-teal-800">
                     {totalGaps}%
                  </span>
                  <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Deficit</span>
                </div>
              </div>
              
              <div className="w-full space-y-3">
                {data.gaps?.map((gap: any, index: number) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2 font-semibold text-gray-700">
                      <span className={`w-2.5 h-2.5 rounded-full ${gap.color}`}></span> {gap.name}
                    </div>
                    <span className="font-bold">{gap.percentage}% Gap</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Metrics Grid Driven Subsystem */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {data.metrics?.map((metric: any, index: number) => (
              <div key={index} className={`${metric.condition === 'low' ? 'bg-red-50/50 border-red-100/50' : 'bg-gray-50/80 border-gray-100/50'} rounded-2xl p-5 border`}>
                <p className="text-[10px] font-bold text-gray-500 tracking-widest uppercase mb-1">{metric.name}</p>
                <p className={`text-2xl font-bold mb-2 ${metric.condition === 'low' ? 'text-red-700' : 'text-gray-900'}`}>{metric.value}</p>
                <p className={`text-xs font-semibold flex items-center gap-1 ${metric.condition === 'low' ? 'text-red-600' : 'text-teal-600'}`}>
                  {metric.condition === 'optimal' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                  {metric.status}
                </p>
              </div>
            ))}
          </div>

          {/* Analysis Split Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Potential Clinical Causes</h2>
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 space-y-8">
                {data.causes?.map((cause: any, index: number) => (
                  <div key={index} className="flex gap-5">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-teal-50 text-teal-700 flex-shrink-0">
                      {cause.icon === 'Utensils' ? <Utensils className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-2">{cause.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {cause.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Health Risk Assessment</h2>
              <div className="space-y-4">
                {data.risks?.map((risk: any, index: number) => (
                  <div key={index} className={`${risk.level === 'high' ? 'bg-red-50/50 border-red-100' : 'bg-white shadow-sm border-gray-100'} rounded-2xl p-6 border`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[10px] font-bold tracking-widest uppercase ${risk.level === 'high' ? 'text-red-600' : 'text-teal-700'}`}>
                        {risk.type}
                      </span>
                      {risk.level === 'high' ? <ShieldAlert className="w-5 h-5 text-red-600" /> : <ShieldCheck className="w-5 h-5 text-teal-700" />}
                    </div>
                    <h4 className="font-bold text-gray-900 text-lg mb-2">{risk.title}</h4>
                    <p className={`text-sm leading-relaxed ${risk.level === 'high' ? 'text-gray-700' : 'text-gray-600'}`}>
                      {risk.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Expert Consultation CTA */}
          <div className="bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] rounded-3xl p-8 md:p-10 border border-gray-200 relative overflow-hidden mt-8">
             {/* Decorative abstract elements */}
            <div className="absolute right-0 top-0 w-64 h-full bg-gradient-to-l from-gray-200/50 to-transparent"></div>
            <div className="absolute right-12 top-10 w-32 h-32 border-4 border-gray-100/50 rounded-lg transform rotate-12"></div>
            
            <div className="relative z-10 max-w-xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Expert Consultation Required?</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Discuss these findings with Dr. Glass for a personalized supplementation protocol tailored to your metabolism.
              </p>
              <button className="bg-[#0b7a62] hover:bg-[#075c49] text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-colors active:scale-95 text-sm">
                Schedule Analysis Review
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}