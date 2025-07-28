import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';

interface BookmarkCardProps {
  title: string;
  url: string;
  description: string;
  category: string;
  icon?: React.ReactNode;
}

export const BookmarkCard: React.FC<BookmarkCardProps> = ({
  title,
  url,
  description,
  category,
  icon
}) => {
  const handleClick = () => {
    window.open(url, '_blank');
  };

  return (
    <div 
      onClick={handleClick}
      className="group bg-black/60 backdrop-blur-sm border border-green-500/30 rounded-lg p-3 cursor-pointer transition-all duration-300 hover:border-green-400/60 hover:bg-green-500/10 hover:shadow-lg hover:shadow-green-500/20 hover:scale-105"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="text-green-400 p-1.5 bg-green-500/10 rounded-lg group-hover:bg-green-500/20 transition-colors">
            {icon || <Globe size={18} />}
          </div>
          <div>
            <h3 className="text-green-300 font-semibold text-sm group-hover:text-green-200 transition-colors">
              {title}
            </h3>
            <span className="text-green-600 text-xs uppercase tracking-wider opacity-80">
              {category}
            </span>
          </div>
        </div>
        <ExternalLink 
          size={14} 
          className="text-green-500/60 group-hover:text-green-400 transition-colors opacity-0 group-hover:opacity-100" 
        />
      </div>
      
      <p className="text-green-400/80 text-xs leading-relaxed group-hover:text-green-300/90 transition-colors">
        {description}
      </p>
      
      <div className="mt-2 flex items-center text-xs text-green-600 opacity-70">
        <span className="truncate">{url}</span>
      </div>
    </div>
  );
};