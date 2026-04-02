"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  FileText, 
  BarChart2, 
  Activity, 
  Calendar, 
  Settings, 
  HelpCircle,
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Report Submission', href: '/', icon: FileText },
    { label: 'Report Analysis', href: '/report-analysis', icon: BarChart2 },
    { label: 'Diet & Workout', href: '/diet-workout', icon: Activity },
    { label: 'Daily Tracking', href: '/daily-tracker', icon: Calendar },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-[#f4f6f8] border-r border-gray-100 hidden md:flex flex-col justify-between z-50">
        <div>
          <div className="p-6">
            <h1 className="text-lg font-bold text-gray-900">The Clinical Ethereal</h1>
            <p className="text-sm text-gray-500 font-medium mt-1">Precision Care</p>
          </div>
          <nav className="px-4 mt-6 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-100/50 text-blue-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 space-y-4 mb-4">
          <div className="flex items-center gap-3 px-4 py-2 border border-gray-200 rounded-xl bg-white shadow-sm">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" alt="Dr. Elena Glass" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900 leading-tight">Dr. Elena Glass</p>
              <p className="text-xs text-gray-500 font-semibold tracking-wide uppercase">Pathologist</p>
            </div>
          </div>

          <nav className="px-2 space-y-1">
            <a href="#" className="flex items-center gap-3 px-2 py-2 text-gray-600 hover:text-gray-900 font-medium transition-colors">
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-2 py-2 text-gray-600 hover:text-gray-900 font-medium transition-colors">
              <HelpCircle className="w-5 h-5" />
              <span>Support</span>
            </a>
          </nav>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 flex items-center justify-around px-2 py-3 z-50 md:hidden shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] pb-safe">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${
                isActive
                  ? 'text-teal-700'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className={`p-1.5 rounded-full ${isActive ? 'bg-teal-50' : 'bg-transparent'}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-semibold text-center ${isActive ? 'text-teal-700' : 'text-gray-500'}`}>{item.label.split(' ')[0]}</span>
            </Link>
          )
        })}
      </nav>
    </>
  );
}
