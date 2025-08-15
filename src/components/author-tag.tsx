import React, { useState } from 'react';
import { X } from 'lucide-react';

export function AuthorTag() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleTagClick = () => {
    window.open('https://aarroonn-20.vercel.app/', '_blank');
  };

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVisible(false);
  };

  return (
    <div 
      className="fixed bottom-4 right-4 z-50 group cursor-pointer"
      onClick={handleTagClick}
    >
      <div className="bg-gradient-primary text-primary-foreground px-3 py-1.5 rounded-full text-xs font-medium shadow-primary flex items-center gap-2 hover:shadow-glow transition-all duration-300">
        <span>by Aaron</span>
        <button
          onClick={handleDismiss}
          className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}