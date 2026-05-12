import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className="bg-void-base w-full h-[56px] sticky top-0 z-50 border-b border-outline-variant shadow-sm flex justify-between items-center px-lg">
      {/* Search Bar */}
      <div className="flex-1 flex items-center max-w-md relative group">
        <span className={`material-symbols-outlined absolute left-sm transition-colors duration-200 ${isSearchFocused ? 'text-secondary' : 'text-text-muted'}`}>search</span>
        <input
          className="w-full bg-void-abyss border border-outline-variant rounded py-xs pl-xl pr-sm font-label-sm text-label-sm text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all duration-300 placeholder:text-text-muted"
          placeholder="Search resources, pods, logs..."
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
        />
        <div className={`absolute right-sm flex gap-xs transition-opacity duration-200 ${isSearchFocused || searchQuery ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <span className="px-xs py-[2px] rounded bg-void-surface border border-outline-variant text-label-xs font-label-xs text-text-muted">⌘</span>
          <span className="px-xs py-[2px] rounded bg-void-surface border border-outline-variant text-label-xs font-label-xs text-text-muted">K</span>
        </div>
        
        {/* Search Results Dropdown Simulation */}
        {(isSearchFocused && searchQuery) && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-void-surface border border-outline-variant rounded-lg shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 z-50">
            <div className="px-md py-sm border-b border-outline-variant text-label-xs text-text-muted font-label-sm uppercase tracking-wider">
              Recent searches
            </div>
            <button className="w-full text-left px-md py-sm hover:bg-void-elevated transition-colors flex items-center gap-sm">
              <span className="material-symbols-outlined text-text-muted text-[18px]">history</span>
              <span className="text-sm font-body-base text-on-surface">pod/payment-gateway</span>
            </button>
            <button className="w-full text-left px-md py-sm hover:bg-void-elevated transition-colors flex items-center gap-sm">
              <span className="material-symbols-outlined text-text-muted text-[18px]">history</span>
              <span className="text-sm font-body-base text-on-surface">namespace: default</span>
            </button>
          </div>
        )}
      </div>

      {/* Brand */}
      <div className="absolute left-1/2 -translate-x-1/2 font-hero text-headline-xl text-secondary tracking-tighter hidden lg:block">
        KubeNexus AI
      </div>

      {/* Trailing Icons */}
      <div className="flex items-center gap-md">
        <button className="text-on-surface-variant hover:text-secondary-fixed transition-colors cursor-pointer active:opacity-80 relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-[2px] right-[2px] w-2 h-2 bg-signal-critical rounded-full border border-void-base"></span>
        </button>
        <button className="text-on-surface-variant hover:text-secondary-fixed transition-colors cursor-pointer active:opacity-80">
          <span className="material-symbols-outlined">terminal</span>
        </button>
        <button
          onClick={() => navigate('/settings')}
          className="text-on-surface-variant hover:text-secondary-fixed transition-colors cursor-pointer active:opacity-80"
        >
          <span className="material-symbols-outlined">settings</span>
        </button>
        <div className="h-6 w-px bg-outline-variant mx-xs"></div>
        <div className="w-8 h-8 rounded-full bg-void-highlight border border-outline-variant overflow-hidden cursor-pointer flex items-center justify-center">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
        </div>
      </div>
    </header>
  );
}
