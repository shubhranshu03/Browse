"use client";
import React, { useState } from 'react';
import { Wand2, FileText, Search, Github, Download } from 'lucide-react';

const Why = () => {
  const [email, setEmail] = useState('');
  const [activeTab, setActiveTab] = useState('browse');

  return (
    <div className="min-h-screen bg-[#F0F0F0] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-8">
            Use <span className="text-orange-500 italic">BrowserOS</span> To
          </h1>

          {/* Tab Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <button
              onClick={() => setActiveTab('browse')}
              className={`flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full border transition-all text-sm sm:text-base ${
                activeTab === 'browse'
                  ? 'bg-orange-50 border-orange-500 text-orange-600'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              <Wand2 className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="font-medium">Browse</span>
            </button>

            <button
              onClick={() => setActiveTab('extract')}
              className={`flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full border transition-all text-sm sm:text-base ${
                activeTab === 'extract'
                  ? 'bg-orange-50 border-orange-500 text-orange-600'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="font-medium">Extract</span>
            </button>

            <button
              onClick={() => setActiveTab('research')}
              className={`flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full border transition-all text-sm sm:text-base ${
                activeTab === 'research'
                  ? 'bg-orange-50 border-orange-500 text-orange-600'
                  : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              <Search className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="font-medium">Research</span>
            </button>
          </div>
        </div>

        {/* Video Container */}
        <div className="mb-12">
          <div className="rounded-3xl overflow-hidden">
            <video
              className="w-full"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/Demo2 (2).mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Email Input and Download Button */}
        <div className="flex justify-center w-full px-4 mb-6">
          <div className="relative flex flex-col sm:flex-row items-center w-full max-w-xl space-y-4 sm:space-y-0">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 sm:px-6 py-3 sm:py-4 sm:pr-52 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-sm sm:text-base text-gray-700 placeholder-gray-400 shadow-sm"
            />
            <button className="w-full sm:w-auto sm:absolute sm:right-0 px-4 sm:px-5 py-3 bg-[#3D2417] text-white rounded-full font-medium hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-lg text-sm sm:text-base">
              Download BrowserOS
              <Download size={16} className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Star on GitHub Link */}
        <div className="mt-4 flex flex-col items-center space-y-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/90 border border-gray-200/60 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 hover:bg-white transition-colors shadow-sm"
          >
            <Github size={16} className="text-gray-700 w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-gray-900 font-medium text-xs sm:text-sm">Star on GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Why;