import React from 'react';
import { Radio, Music } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-800 p-4 mb-8">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity">
          <div className="relative">
            <Radio className="w-8 h-8 text-indigo-500 animate-pulse" />
            <Music className="w-4 h-4 text-pink-500 absolute -top-1 -right-1 animate-bounce" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              VibeShare
            </h1>
            <p className="text-xs text-slate-400">The Global Jukebox</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs font-medium px-3 py-1 bg-slate-800 rounded-full border border-slate-700 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            LIVE
          </div>
        </div>
      </div>
    </header>
  );
};