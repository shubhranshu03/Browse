"use client";

import React, { useState } from 'react';
import { Download, Github } from 'lucide-react';

export default function Share() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-stone-100 relative overflow-hidden">
      {/* Background Pattern - Very Subtle */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-32 h-32 bg-orange-100/30 rounded-sm"></div>
        <div className="absolute top-16 left-12 w-24 h-24 bg-orange-100/20 rounded-sm"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-orange-100/30 rounded-sm"></div>
        <div className="absolute bottom-12 right-12 w-32 h-32 bg-orange-100/25 rounded-sm"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        {/* Main Heading */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center mb-6 max-w-4xl leading-tight px-4">
          <span className="font-serif text-gray-900">The Open Source </span>
          <span className="font-serif italic text-orange-500">Agentic</span>
          <span className="font-serif italic text-orange-500 block">Browser</span>
        </h1>

        {/* Description */}
        <p className="text-sm md:text-base text-center max-w-xl mb-10 leading-relaxed px-4 text-gray-600">
          BrowserOS is an AI-powered browser that turns your words into actions. Just describe your task in plain language — it handles all the clicking, typing, and navigating for you. A privacy-first alternative to Chrome, reimagined for the AI era.
        </p>

        {/* Email Input and Download Button */}
        <div className="relative flex flex-col sm:flex-row items-center w-full max-w-xs sm:max-w-md md:max-w-xl px-4 mb-6 space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="relative w-full">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-4 sm:px-6 py-2.5 sm:py-3 md:py-4 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-xs sm:text-sm md:text-base text-gray-700 placeholder-gray-400 shadow-sm"
            />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-3 bg-[#3D2417] text-white rounded-full font-medium hover:bg-opacity-90 transition-colors flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shadow-lg text-xs sm:text-sm">
              <span className="hidden sm:inline">Download BrowserOS</span>
              <span className="sm:hidden">Download</span>
              <Download className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
            </button>
          </div>
        </div>

        {/* Social Media and GitHub Star Section */}
        <div className="mt-3 sm:mt-4 flex flex-col items-center space-y-3 sm:space-y-4">
          <a 
            href="https://github.com/yourusername/browseros" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 bg-white/90 border border-gray-200/60 rounded-full px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 hover:bg-white transition-colors shadow-sm"
          >
            <Github className="w-3 h-3 sm:w-4 sm:h-4 text-gray-700" />
            <span className="text-[11px] sm:text-xs md:text-sm text-gray-900 font-medium">Star on GitHub</span>
          </a>
          
          <div className="flex items-center gap-3 sm:gap-4">
            <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor" className="sm:w-[18px] sm:h-[18px]">
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8423-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8734-1.2952 1.226-1.9949a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8904a.077.077 0 01-.0076-.1277c.1258-.0943.252-.1923.3728-.2914a.0743.0743 0 01.0773-.0105c3.9343 1.7941 8.1825 1.7941 12.0668 0a.0742.0742 0 01.0774.0095c.1209.0991.247.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8904.0766.0766 0 00-.0407.1057c.3604.6997.7722 1.3645 1.226 1.9949a.0765.0765 0 00.0842.0276c1.9585-.6066 3.947-1.5218 6.0002-3.0294a.077.077 0 00.0313-.0561c.4844-5.0742-.8349-9.5578-3.5274-13.5521a.061.061 0 00-.0312-.0278zM8.02 15.3312c-1.1727 0-2.137-1.0782-2.137-2.4028s.9508-2.4028 2.137-2.4028c1.1861 0 2.1502 1.0782 2.1371 2.4028 0 1.3246-.9508 2.4028-2.137 2.4028zm7.9702 0c-1.1727 0-2.137-1.0782-2.137-2.4028s.9508-2.4028 2.137-2.4028c1.1861 0 2.1502 1.0782 2.1371 2.4028 0 1.3246-.9512 2.4028-2.1371 2.4028z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600 transition-colors">
              <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor" className="sm:w-[18px] sm:h-[18px]">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
