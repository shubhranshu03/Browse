"use client";
import React, { useState } from 'react';
import { Plus, Minus, Mail } from 'lucide-react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const Review = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: 'What makes BrowserOS different from other browsers?',
      answer: 'BrowserOS is built with AI-first capabilities, local AI agents, and privacy-focused features. Unlike traditional browsers, it allows you to automate tasks with natural language, run local LLMs, and integrates seamlessly with your productivity tools through MCP servers.'
    },
    {
      id: 2,
      question: 'Is BrowserOS compatible with Chrome extensions?',
      answer: 'Yes, BrowserOS is built on Chromium, which means it supports all Chrome extensions. You can install and use your favorite extensions just like you would in Chrome.'
    },
    {
      id: 3,
      question: 'What AI models does BrowserOS support?',
      answer: 'BrowserOS supports multiple AI models including ChatGPT, Claude, Gemini, and Grok. You can also run local models using Ollama for complete privacy. The browser provides a unified interface to access all these models.'
    },
    {
      id: 4,
      question: 'How much does BrowserOS cost?',
      answer: 'BrowserOS is completely free and open-source. You can download and use it without any cost. We believe in making powerful AI tools accessible to everyone.'
    },
    {
      id: 5,
      question: 'What operating systems does BrowserOS support?',
      answer: 'BrowserOS currently supports macOS, Windows, and Linux. We provide native builds for all major operating systems to ensure optimal performance.'
    },
    {
      id: 6,
      question: 'Can I contribute to BrowserOS development?',
      answer: 'Absolutely! BrowserOS is open-source and we welcome contributions from the community. You can contribute code, report bugs, suggest features, or help with documentation on our GitHub repository.'
    }
  ];

  const toggleItem = (id: number) => {
    setOpenItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#3D2417]">
            Frequently Asked Questions
          </h1>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-16">
          {faqData.map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all hover:shadow-md"
            >
              <button
                onClick={() => toggleItem(faq.id)}
                className="w-full flex items-center justify-between p-4 sm:p-6 text-left"
              >
                <span className="text-gray-600 font-medium pr-4 text-sm sm:text-base">
                  {faq.question}
                </span>
                <div className="flex-shrink-0">
                  {openItems.includes(faq.id) ? (
                    <Minus className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  ) : (
                    <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  )}
                </div>
              </button>
              
              {openItems.includes(faq.id) && (
                <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="text-center">
          <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">Got more questions?</p>
          <button className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-[#3D2417] text-white rounded-full hover:bg-[#3D2417]/80 transition-colors font-medium shadow-lg text-xs sm:text-sm">
            Contact Us
            <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Review;