import DailyTracker from '@/components/DailyTracker';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';

export default function DailyTrackerPage() {
  return (
    <div className="flex min-h-screen bg-[#FBFCFC] font-sans antialiased text-gray-900">
      <Sidebar />
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen w-full relative transition-all duration-300">
        <Navbar />
        <div className="flex-1 w-full mx-auto pb-24 md:pb-12">
          <DailyTracker />
        </div>
      </main>
    </div>
  );
}
