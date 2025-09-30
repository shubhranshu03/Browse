import React from 'react';
import Image from 'next/image';
import { Zap, Shield, Sparkles } from 'lucide-react';

const New = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif">
            BrowserOS for <span className="text-orange-500 italic">Work</span>
          </h1>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Left Column - Image */}
          <div className="mb-8 md:mb-0">
            <Image 
              src="/home2 (2).png" 
              alt="BrowserOS Work Interface" 
              width={500}
              height={500}
              className="w-full md:w-[110%] rounded-2xl shadow-xl mx-auto md:relative md:top-12 md:right-[-34]"
            />
          </div>

          {/* Right Column - Cards */}
          <div className="space-y-6 max-w-md mx-auto">
            {/* Productivity Card */}
            <div className="bg-gray-100 hover:bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 w-full transition-colors duration-300">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500" />
                <span className="text-orange-500 text-xs sm:text-sm font-medium">Productivity</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3">
                Next-gen productivity
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Turn your browser into a second brain — search history and bookmarks by meaning, not just keywords. The built-in highlighter keeps important bits right where you found them. No more lost research.
              </p>
            </div>

            {/* Privacy Card */}
            <div className="bg-gray-100 hover:bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 w-full transition-colors duration-300">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500" />
                <span className="text-orange-500 text-xs sm:text-sm font-medium">Privacy</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3">
                True privacy with local LLMs
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Run models locally with Ollama or bring your own API keys for cloud models. Your company and work data stay on your machine unless you choose to send it out.
              </p>
            </div>

            {/* Personal Assistant Card */}
            <div className="bg-gray-100 hover:bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 w-full transition-colors duration-300">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500" />
                <span className="text-orange-500 text-xs sm:text-sm font-medium">Personal Assistant</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3">
                Your executive assistant, built in
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                Our built-in AI assistant connects to your work apps like Gmail andCalendar, to draft replies and schedule meetings. You focus on the real work — your browser handles the rest.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default New;