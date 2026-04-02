"use client";

import React, { useRef, useState } from 'react';
import { UploadCloud, Loader2, Camera, FileUp } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SubmitFile() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [age, setAge] = useState('');
  const router = useRouter();

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!age) {
       alert('Please enter your age before uploading a report.');
       return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('age', age);

      // Call our Next.js API route that processes the PDF
      const response = await fetch('/api/analyze-report', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('File upload failed');
      
      const data = await response.json();
      
      // Save submission history
      const newSubmission = {
        id: Date.now(),
        name: file.name,
        time: "Just now",
        size: (file.size / (1024 * 1024)).toFixed(1) + " MB",
        status: "Completed",
        statusDetail: "READY FOR REVIEW",
        color: "bg-teal-600",
        iconColor: "text-teal-600 bg-gray-100",
        action: "button",
        analyzedData: data
      };
      const existingHistory = JSON.parse(localStorage.getItem('submissionHistory') || '[]');
      localStorage.setItem('submissionHistory', JSON.stringify([newSubmission, ...existingHistory]));

      // Dispatch event to update the Recent Submissions list dynamically on the same page
      window.dispatchEvent(new Event('submissionUpdated'));

      // Pass the analyzed data via session storage to simulate the dynamic dashboard
      sessionStorage.setItem('analyzedReport', JSON.stringify(data));

      // Persist a reusable report text context so Diet & Workout can run without re-upload.
      const reportText =
        typeof data?.reportText === 'string' && data.reportText.trim().length > 0
          ? data.reportText
          : JSON.stringify({
              summary: data?.summary,
              metrics: data?.metrics,
              nutrientLevels: data?.nutrientLevels,
              risks: data?.risks,
            });
      sessionStorage.setItem('reportText', reportText);
      
      // Redirect to the dynamic dashboard
      router.push('/report-analysis');
    } catch (error) {
      console.error('Error uploading file', error);
      alert('Failed to analyze the medical report. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleBrowseClick = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    if (!age) {
       alert('Please enter your age first.');
       return;
    }
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleCameraClick = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    if (!age) {
       alert('Please enter your age first.');
       return;
    }
    if (cameraInputRef.current) {
      cameraInputRef.current.click();
    }
  };

  return (
    <div className="w-full mb-12">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">Upload Diagnostics</h3>
        <p className="text-gray-500 mt-2 text-sm leading-relaxed max-w-3xl">
          Securely upload clinical reports for automated analysis. We support PDF documents and image formats (JPG, PNG, WEBP) for direct scan reading.
        </p>
      </div>

      <div className="w-full max-w-md mx-auto mb-8 relative z-20">
        <label htmlFor="ageInput" className="block text-sm font-medium text-gray-700 mb-2">Patient Age*</label>
        <input 
          id="ageInput"
          type="number" 
          value={age} 
          onChange={(e) => setAge(e.target.value)} 
          placeholder="Enter age before uploading"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all shadow-sm bg-white/80 backdrop-blur-sm"
          required
        />
        {!age && <p className="text-xs text-amber-600 mt-2 font-medium">Age is required for accurate clinical benchmarking.</p>}
      </div>

      <div
        onClick={isUploading ? undefined : (e) => handleBrowseClick(e)}
        className={`relative overflow-hidden w-full bg-gradient-to-br from-[#0c8a6f] via-[#0b7a62] to-[#04614e] rounded-2xl shadow-xl flex flex-col items-center justify-center p-16 md:p-24 transition-all group ${
          isUploading ? 'opacity-80 cursor-wait' : 'hover:shadow-2xl hover:bg-gradient-to-br hover:from-[#0d997b] hover:via-[#0c8a6f] hover:to-[#05755e] cursor-pointer hover:border-teal-500/20'
        } border-4 border-transparent`}
      >
        
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept=".pdf,.dcm,.png,.jpg,.jpeg,.webp,.csv" 
          style={{ display: 'none' }}
        />
        
        <input 
          type="file" 
          ref={cameraInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          capture="environment"
          style={{ display: 'none' }}
        />
        
        {/* Decorative subtle patterns/circles could go here */}
        <div className="absolute top-0 right-0 -m-32 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -m-32 w-64 h-64 bg-teal-300/10 rounded-full blur-3xl" />
        
        <div className={`relative z-10 w-24 h-24 mb-6 md:mb-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transition-all duration-300 ease-out shadow-lg ${
          isUploading ? 'animate-pulse' : 'group-hover:scale-110 group-hover:bg-white/15'
        }`}>
          {isUploading ? (
            <Loader2 className="w-10 h-10 text-white animate-spin" />
          ) : (
            <UploadCloud className="w-10 h-10 text-white" />
          )}
        </div>
        
        <h2 className="relative z-10 text-2xl md:text-4xl font-extrabold text-white text-center mb-3 md:mb-4 tracking-tight drop-shadow-sm">
          {isUploading ? 'Analyzing Medical Report...' : 'Drag & drop reports or images'}
        </h2>
        
        <p className="relative z-10 text-teal-100/90 text-sm md:text-base text-center mb-8 md:mb-10 font-medium">
          {isUploading ? 'Using Gemini to extract and benchmark quantitative values...' : 'or click a button below to choose your method'}
        </p>
        
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 items-center mt-2">
          <button 
            type="button"
            disabled={isUploading}
            onClick={isUploading ? undefined : handleBrowseClick}
            className={`px-8 py-3.5 bg-white text-teal-800 font-bold rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm w-full sm:w-auto ${
              isUploading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl hover:bg-gray-50 hover:scale-[1.02] active:scale-95 transform'
            }`}
          >
            {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4" />}
            {isUploading ? 'Processing...' : 'Browse Files'}
          </button>

          <button 
            type="button"
            disabled={isUploading}
            onClick={isUploading ? undefined : handleCameraClick}
            className={`px-8 py-3.5 bg-teal-800/40 hover:bg-teal-800/60 backdrop-blur-md border border-white/20 text-white font-bold rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm w-full sm:w-auto ${
              isUploading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl hover:scale-[1.02] active:scale-95 transform'
            }`}
          >
            <Camera className="w-4 h-4" />
            Take a Picture
          </button>
        </div>
      </div>
    </div>
  );
}
