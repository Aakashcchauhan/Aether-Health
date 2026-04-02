import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import SubmitFile from '@/components/SubmitFile';
import RecentSubmissions from '@/components/RecentSubmissions';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#fbfcfc] font-sans antialiased text-gray-900">
      <Sidebar />
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen w-full relative transition-all duration-300">
        <Navbar />
        <div className="flex-1 px-4 sm:px-6 md:px-10 max-w-[1200px] w-full mx-auto">
          <SubmitFile />
          <RecentSubmissions />
        </div>
      </main>
    </div>
  );
}
