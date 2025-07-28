import React from 'react';
import { BookmarkCard } from './BookmarkCard';

interface Bookmark {
  title: string;
  url: string;
  description: string;
  icon?: React.ReactNode;
}

interface CategorySectionProps {
  title: string;
  icon: React.ReactNode;
  bookmarks: Bookmark[];
  category: string;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  title,
  icon,
  bookmarks,
  category
}) => {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="text-green-400 p-2 bg-green-500/20 rounded-lg">
          {icon}
        </div>
        <h2 className="text-2xl font-bold text-green-300 font-mono">
          // {title}
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-green-500/50 to-transparent"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {bookmarks.map((bookmark, index) => (
          <BookmarkCard
            key={index}
            title={bookmark.title}
            url={bookmark.url}
            description={bookmark.description}
            category={category}
            icon={bookmark.icon}
          />
        ))}
      </div>
    </div>
  );
};