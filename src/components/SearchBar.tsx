import React, { useState } from 'react';
import { Search, Command } from 'lucide-react';

export const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-green-500 z-10" size={20} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the matrix... [Ctrl+K]"
          className="w-full bg-black/60 backdrop-blur-sm border border-green-500/30 rounded-lg py-4 pl-12 pr-16 text-green-300 placeholder-green-600 focus:outline-none focus:border-green-400/60 focus:bg-green-500/5 transition-all duration-300 font-mono"
        />
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-1 text-green-600 text-sm">
          <Command size={14} />
          <span>K</span>
        </div>
      </div>
    </form>
  );
};