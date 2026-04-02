"use client";

import { useState } from 'react';
import DietWorkoutPlanner from '@/components/DietWorkoutPlanner';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import { AskAIButton } from '@/components/AskAIButton';
import { HealthAssistantModal } from '@/components/HealthAssistantModal';

export default function DietWorkoutPage() {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#fbfcfc] font-sans antialiased text-gray-900">
      <Sidebar />
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen w-full relative transition-all duration-300">
        <Navbar />
        <div className="flex-1 w-full mx-auto pb-24 md:pb-12">
          <DietWorkoutPlanner />
        </div>
      </main>

      <AskAIButton onClick={() => setIsAssistantOpen(true)} />
      <HealthAssistantModal 
        isOpen={isAssistantOpen} 
        onClose={() => setIsAssistantOpen(false)} 
      />
    </div>
  );
}