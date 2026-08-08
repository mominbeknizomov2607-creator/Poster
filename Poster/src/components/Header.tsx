import React from 'react';
import {
  Sparkles,
  LayoutDashboard,
  Wand2,
  FolderKanban,
  FileText,
  Lightbulb,
  Sun,
  Moon,
  Plus,
} from 'lucide-react';

interface HeaderProps {
  activeTab: 'dashboard' | 'creator' | 'templates' | 'mydesigns' | 'prompt-gen' | 'editor';
  setActiveTab: (tab: 'dashboard' | 'creator' | 'templates' | 'mydesigns' | 'prompt-gen' | 'editor') => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onNewPosterClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  onNewPosterClick,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#27272a] bg-[#09090b]/80 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer group select-none shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#09090b] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                AI Poster
              </span>
              <span className="font-semibold text-zinc-100 text-lg">
                Maker
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                BENTO PRO
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 -mt-1 hidden sm:block">
              AI Design Studio
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-[#121215] p-1 rounded-xl border border-[#27272a]">
          <button
            id="nav-tab-dashboard"
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-zinc-800 text-white shadow-sm border border-zinc-700/60'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-indigo-400" />
            <span>Dashboard</span>
          </button>

          <button
            id="nav-tab-creator"
            onClick={() => setActiveTab('creator')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'creator'
                ? 'bg-zinc-800 text-white shadow-sm border border-zinc-700/60'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Wand2 className="w-4 h-4 text-purple-400" />
            <span>AI Creator</span>
          </button>

          <button
            id="nav-tab-templates"
            onClick={() => setActiveTab('templates')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'templates'
                ? 'bg-zinc-800 text-white shadow-sm border border-zinc-700/60'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <FolderKanban className="w-4 h-4 text-blue-400" />
            <span>Templates</span>
          </button>

          <button
            id="nav-tab-mydesigns"
            onClick={() => setActiveTab('mydesigns')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'mydesigns'
                ? 'bg-zinc-800 text-white shadow-sm border border-zinc-700/60'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-400" />
            <span>My Designs</span>
          </button>

          <button
            id="nav-tab-prompt-gen"
            onClick={() => setActiveTab('prompt-gen')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'prompt-gen'
                ? 'bg-zinc-800 text-white shadow-sm border border-zinc-700/60'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Prompt Generator</span>
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Create CTA */}
          <button
            id="header-create-poster-btn"
            onClick={onNewPosterClick}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 active:scale-95 transition-all shadow-md shadow-indigo-500/20"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Create Poster with AI</span>
            <span className="sm:hidden">Create</span>
          </button>

          {/* Theme Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
            title="Toggle theme"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden border-t border-[#27272a] bg-[#09090b]/95 fixed bottom-0 left-0 right-0 z-40 px-2 py-1.5 flex items-center justify-around shadow-lg backdrop-blur-md">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 p-1.5 text-[10px] font-medium ${
            activeTab === 'dashboard' ? 'text-indigo-400 font-bold' : 'text-zinc-400'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </button>
        <button
          onClick={() => setActiveTab('creator')}
          className={`flex flex-col items-center gap-1 p-1.5 text-[10px] font-medium ${
            activeTab === 'creator' ? 'text-purple-400 font-bold' : 'text-zinc-400'
          }`}
        >
          <Wand2 className="w-5 h-5 text-purple-400" />
          <span>AI Creator</span>
        </button>
        <button
          onClick={() => setActiveTab('templates')}
          className={`flex flex-col items-center gap-1 p-1.5 text-[10px] font-medium ${
            activeTab === 'templates' ? 'text-indigo-400 font-bold' : 'text-zinc-400'
          }`}
        >
          <FolderKanban className="w-5 h-5" />
          <span>Templates</span>
        </button>
        <button
          onClick={() => setActiveTab('mydesigns')}
          className={`flex flex-col items-center gap-1 p-1.5 text-[10px] font-medium ${
            activeTab === 'mydesigns' ? 'text-indigo-400 font-bold' : 'text-zinc-400'
          }`}
        >
          <FileText className="w-5 h-5" />
          <span>My Designs</span>
        </button>
        <button
          onClick={() => setActiveTab('prompt-gen')}
          className={`flex flex-col items-center gap-1 p-1.5 text-[10px] font-medium ${
            activeTab === 'prompt-gen' ? 'text-amber-400 font-bold' : 'text-zinc-400'
          }`}
        >
          <Lightbulb className="w-5 h-5 text-amber-400" />
          <span>Prompt AI</span>
        </button>
      </div>
    </header>
  );
};
