import React, { useEffect } from 'react';
import { README } from './pages/README';
import { MatrixRain } from './components/MatrixRain';
import { Terminal } from './components/Terminal';
import { SearchBar } from './components/SearchBar';
import { CategorySection } from './components/CategorySection';
import { OSTopBar } from './components/OSTopBar';
import { BinaryClock } from './components/BinaryClock';
import { bookmarksData } from './data/bookmarks.tsx';
import { Code2, Wrench, BookOpen, Shield, GraduationCap, Users, Briefcase, MessageCircle } from 'lucide-react';

function App() {
  // Check if we should show README page
  const showReadme = window.location.hash === '#readme';
  
  if (showReadme) {
    return <README />;
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-black text-green-400 overflow-x-hidden">
      <MatrixRain />
      <OSTopBar />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-6 py-8 pt-20">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold font-mono text-green-300 mb-4 tracking-wider">
              <span className="text-green-500">[</span>
              DEV_PORTAL
              <span className="text-green-500">]</span>
            </h1>
            <div className="flex justify-center">
              <BinaryClock />
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-300 mx-auto mt-4"></div>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <Terminal />
          </div>

          <div className="mb-12">
            <SearchBar />
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-6 pb-12">
          <CategorySection
            title="LEARNING"
            icon={<GraduationCap size={24} />}
            bookmarks={bookmarksData.learning}
            category="learning"
          />

          <CategorySection
            title="PRODUCTIVITY"
            icon={<Briefcase size={24} />}
            bookmarks={bookmarksData.productivity}
            category="productivity"
          />

          <CategorySection
            title="DEVELOPMENT"
            icon={<Code2 size={24} />}
            bookmarks={bookmarksData.development}
            category="dev"
          />

          <CategorySection
            title="TOOLS"
            icon={<Wrench size={24} />}
            bookmarks={bookmarksData.tools}
            category="tools"
          />

          <CategorySection
            title="RESOURCES"
            icon={<BookOpen size={24} />}
            bookmarks={bookmarksData.resources}
            category="resources"
          />

          <CategorySection
            title="SECURITY"
            icon={<Shield size={24} />}
            bookmarks={bookmarksData.security}
            category="security"
          />

          <CategorySection
            title="ENTERTAINMENT"
            icon={<Users size={24} />}
            bookmarks={bookmarksData.entertainment}
            category="entertainment"
          />

          <CategorySection
            title="COMMUNICATION"
            icon={<MessageCircle size={24} />}
            bookmarks={bookmarksData.communication}
            category="communication"
          />
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-8 border-t border-green-500/30">
          <div className="text-center text-green-600 font-mono text-sm">
            <p>// Matrix Portal v2.0 - Ready for development</p>
            <div className="mt-2 flex items-center justify-center gap-4">
              <span>Press <kbd className="bg-green-500/20 px-2 py-1 rounded">Ctrl+K</kbd> to search</span>
              <span>•</span>
              <a 
                href="#readme" 
                className="text-green-400 hover:text-green-300 underline transition-colors"
              >
                README
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;