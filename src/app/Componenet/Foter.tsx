import Image from 'next/image';
import Link from 'next/link';
import { Github, Twitter, MessageCircle } from 'lucide-react';

const Foter = () => {
  return (
    <footer className="bg-[#F0F0F0] py-12">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-12">
          <div className="flex flex-col md:flex-row justify-between items-start space-y-8 md:space-y-0">
            {/* Logo and Description */}
            <div className="flex flex-col items-start max-w-xs">
              <Image 
                src="/browse.png" 
                alt="BrowserOS Logo" 
                width={120}
                height={120}
                className="mb-4"
              />
              <p className="text-sm text-gray-600 text-left">
                We believe browsers should be open source and privacy-first — not tracking software for search or ad companies. The future is agents that automate your work locally and securely. We&apos;re building the best browser for that future.
              </p>
            </div>

            {/* Links Container */}
            <div className="grid grid-cols-3 gap-8 w-full md:w-auto">
              {/* Product Links */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-4">Product</h3>
                <ul className="space-y-3">
                  <li><Link href="#" className="text-gray-600 hover:text-gray-900 text-sm">Features</Link></li>
                  <li><Link href="#" className="text-gray-600 hover:text-gray-900 text-sm">Use cases</Link></li>
                  <li><Link href="#" className="text-gray-600 hover:text-gray-900 text-sm">FAQ</Link></li>
                </ul>
              </div>

              {/* Legal Links */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-4">Legal</h3>
                <ul className="space-y-3">
                  <li><Link href="#" className="text-gray-600 hover:text-gray-900 text-sm">Privacy Policy</Link></li>
                  <li><Link href="#" className="text-gray-600 hover:text-gray-900 text-sm">Terms & Conditions</Link></li>
                </ul>
              </div>

              {/* Community Links */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-4">Community</h3>
                <ul className="space-y-3">
                  <li>
                    <Link href="https://github.com" className="flex items-center text-gray-600 hover:text-gray-900 text-sm">
                      <Github className="mr-2 w-4 h-4" /> GitHub
                    </Link>
                  </li>
                  <li>
                    <Link href="https://x.com" className="flex items-center text-gray-600 hover:text-gray-900 text-sm">
                      <Twitter className="mr-2 w-4 h-4" /> X
                    </Link>
                  </li>
                  <li>
                    <Link href="https://discord.com" className="flex items-center text-gray-600 hover:text-gray-900 text-sm">
                      <MessageCircle className="mr-2 w-4 h-4" /> Discord
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-500">
            © 2025 All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Foter;
