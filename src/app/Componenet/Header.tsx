"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Github, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4 sm:px-6">
        <div className="bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-gray-200/50">
          <div className="flex items-center justify-between px-4 sm:px-8 h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Image 
                src="/browse.png" 
                alt="BrowserOS" 
                width={90}
                height={90}
              />
            </div>

             
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              <a 
                href="#features" 
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors text-sm"
              >
                Features
              </a>
              <a 
                href="#use-cases" 
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors text-sm"
              >
                Use cases
              </a>
              <a 
                href="#faq" 
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors text-sm"
              >
                FAQ
              </a>
            </nav>

            {/* Desktop GitHub Button */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-4 lg:px-5 py-2.5 bg-[#3D2417] text-white rounded-full hover:bg-[#3D2417]/90 transition-colors font-medium text-sm"
            >
              <span className="hidden lg:inline">4k+ GitHub</span>
              <span className="lg:hidden">4k+</span>
              <Github className="w-4 h-4" />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-gray-900"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu - Outside rounded container */}
      {isMenuOpen && (
        <div className="md:hidden fixed top-24 left-1/2 -translate-x-1/2 z-40 w-full max-w-sm px-4">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
            <nav className="flex flex-col gap-3">
              <a 
                href="#features" 
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors text-base py-3 px-4 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Features
              </a>
              <a 
                href="#use-cases" 
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors text-base py-3 px-4 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Use cases
              </a>
              <a 
                href="#faq" 
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors text-base py-3 px-4 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                FAQ
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 bg-[#3D2417] text-white rounded-xl hover:bg-[#3D2417]/90 transition-colors font-medium text-base mt-2"
              >
                <span>4k+ GitHub</span>
                <Github className="w-5 h-5" />
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;