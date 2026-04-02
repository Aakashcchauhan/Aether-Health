import React from 'react';
import { Search, Bell, User } from 'lucide-react';

interface NavbarProps {
  title?: string;
}

export default function Navbar({ title = "Report Submission" }: NavbarProps) {
  return (
    <header className="flex items-center justify-between sticky top-0 py-4 px-6 md:px-10 bg-[#fbfcfc] z-10 w-full mb-4 border-b border-gray-100/50 shadow-[0_4px_30px_-10px_rgba(0,0,0,0.05)]">
      <div>
        <h2 className="text-2xl font-bold text-teal-800 tracking-tight">{title}</h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:flex items-center">
          <Search className="w-5 h-5 text-gray-400 absolute left-4" />
          <input
            type="text"
            placeholder="Search patient records..."
            className="pl-12 pr-6 py-2.5 bg-gray-100/80 hover:bg-gray-100 transition-colors rounded-full border-none focus:ring-2 focus:ring-teal-500/50 outline-none text-sm w-72 text-gray-700 shadow-inner"
          />
        </div>

        <div className="flex items-center gap-5">
          <button className="relative text-gray-600 hover:text-gray-900 transition-colors">
            <Bell className="w-6 h-6" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-400 border-2 border-[#fbfcfc] rounded-full"></span>
          </button>
          <button className="w-9 h-9 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
