"use client";

import React, { useEffect, useState } from 'react';
import { FileText, MoreVertical, MessageSquare } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function RecentSubmissions() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const loadHistory = () => {
      const stored = localStorage.getItem('submissionHistory');
      if (stored) {
        const history = JSON.parse(stored);
        setSubmissions(history);
      } else {
        setSubmissions([]);
      }
    };

    // Load initially
    loadHistory();

    // Listen for new uploads in the same session
    window.addEventListener('submissionUpdated', loadHistory);

    return () => {
      window.removeEventListener('submissionUpdated', loadHistory);
    };
  }, []);

  const handleReview = (sub: any) => {
    if (sub.analyzedData) {
      sessionStorage.setItem('analyzedReport', JSON.stringify(sub.analyzedData));
      router.push('/report-analysis');
    } else {
      alert("No analysis data available for this document.");
    }
  };

  return (
    <div className="w-full pb-10">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">Recent Submissions</h3>
        <button className="text-teal-600 font-bold text-sm tracking-wide bg-teal-50 hover:bg-teal-100 px-4 py-2 rounded-lg transition-colors">
          View all history
        </button>
      </div>

      <div className="space-y-4">
        {submissions.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium text-lg">No files submitted yet</p>
            <p className="text-sm text-gray-400 mt-1">Upload a medical report above to see your history here.</p>
          </div>
        ) : (
          submissions.map((sub) => (
            <div key={sub.id} className="group bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between hover:shadow-md transition-all">
              
              <div className="flex items-center gap-5 mb-4 md:mb-0">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${sub.iconColor}`}>
                <FileText className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-base max-w-[200px] md:max-w-md truncate" title={sub.name}>{sub.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-medium text-gray-500">{sub.time}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span className="text-sm font-medium text-gray-500">{sub.size}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-6 md:gap-10 w-full md:w-auto">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${sub.color}`} />
                  <span className={`font-bold text-sm ${sub.color.replace('bg-', 'text-')}`}>
                    {sub.status}
                  </span>
                </div>
                <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">{sub.statusDetail}</p>
              </div>

              {sub.action === 'button' ? (
                <button 
                  onClick={() => handleReview(sub)}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-blue-500/20 active:scale-95 transition-all w-full md:w-auto justify-center"
                >
                  <MessageSquare className="w-4 h-4" />
                  Ask Clinical AI
                </button>
              ) : (
                <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors ml-auto md:ml-0">
                  <MoreVertical className="w-6 h-6" />
                </button>
              )}
            </div>

          </div>
        )))}
      </div>
    </div>
  );
}
