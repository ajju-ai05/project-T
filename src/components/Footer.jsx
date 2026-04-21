import React from 'react';
import { Code, MessageCircle, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full mt-auto py-8 text-center text-text-dim/60 text-sm flex flex-col items-center space-y-4">
      <div className="flex items-center justify-center space-x-1">
        <span>Built with</span>
        <Heart size={14} className="text-incorrect animate-pulse" />
        <span>for minimalists.</span>
      </div>
      <div className="flex space-x-6">
        <a href="#" className="hover:text-text-main transition-colors" tabIndex={-1}>
          <Code size={18} />
        </a>
        <a href="#" className="hover:text-text-main transition-colors" tabIndex={-1}>
          <MessageCircle size={18} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
