import React from 'react';
import Image from 'next/image';
import { Sparkles, SplitSquareVertical, Server } from 'lucide-react';

const BrowserOSLanding = () => {
  return (
    <div style={{ backgroundColor: '#F0F0F0' }} className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-2">
            Make Your <span className="text-orange-500 italic">Life</span> Easier with
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif">BrowserOS</h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left Column - Cards */}
          <div className="space-y-6 md:pr-8">
            {/* Local AI Agent Card */}
            <div className="bg-gray-100 rounded-2xl p-3 shadow-sm border border-gray-200 w-full md:w-8/12 mx-auto h-auto md:h-64 transition-all duration-300 hover:bg-white hover:shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span className="text-orange-500 font-medium text-base">Local AI Agent</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Build agents with natural language
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Automate any task—from scraping websites to filling out forms—by simply describing what you want to do in plain language. BrowserOS translates your words into a repeatable agent that runs locally, giving you custom automation without code.
              </p>
            </div>

            {/* Split View Card */}
            <div className="bg-gray-100 rounded-2xl p-3 shadow-sm border border-gray-200 w-full md:w-8/12 mx-auto h-auto md:h-64 transition-all duration-300 hover:bg-white hover:shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <SplitSquareVertical className="w-4 h-4 text-orange-500" />
                <span className="text-orange-500 font-medium text-base">Split view</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                ChatGPT, Claude, Gemini on any website
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Summarize articles, draft documents, or get answers without ever leaving the page you are on by opening your favorite AI model in a side panel — ChatGPT, Gemini, Claude or Grok.
              </p>
            </div>

            {/* MCP Server Card */}
            <div className="bg-gray-100 rounded-2xl p-3 shadow-sm border border-gray-200 w-full md:w-8/12 mx-auto h-auto md:h-64 transition-all duration-300 hover:bg-white hover:shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <Server className="w-4 h-4 text-orange-500" />
                <span className="text-orange-500 font-medium text-base">Integrations</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Install any MCP server
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                BrowserOS comes with pre-installed MCP servers for Gmail, Calendar, Docs, Sheets and Notion. One-click install any other MCP server — your browser becomes the command center for all work tools.
              </p>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="sticky top-8 md:ml-[-4rem] mt-8 md:mt-0">
            <Image 
              src="/home1.png.png" 
              alt="BrowserOS Interface" 
              width={500}
              height={500}
              className="w-full md:w-[120%] rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowserOSLanding;