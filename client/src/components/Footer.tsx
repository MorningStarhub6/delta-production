import { Mail, MessageCircle, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold mb-4">Delta Production</h3>
            <p className="text-gray-300">
              Creating revolutionary audio games designed specifically for blind and visually impaired gamers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#games" className="text-gray-300 hover:text-white transition-colors">
                  Our Games
                </a>
              </li>
              <li>
                <a href="#news" className="text-gray-300 hover:text-white transition-colors">
                  News
                </a>
              </li>
              <li>
                <a href="#donate" className="text-gray-300 hover:text-white transition-colors">
                  Donate
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <a
                  href="mailto:nslakshan3@gmail.com"
                  className="text-gray-300 hover:text-white transition-colors break-all"
                >
                  nslakshan3@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <a
                  href="https://wa.me/94743799814"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  +94 743799814
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Send className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <a
                  href="https://t.me/tharu14_20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  @tharu14_20
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <p className="text-center text-gray-400 text-sm">
            &copy; 2025 Delta Production. All rights reserved. Dedicated to creating accessible gaming experiences.
          </p>
        </div>
      </div>
    </footer>
  );
}
