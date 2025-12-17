import React, { useState } from 'react';
import { Send, User, Ghost, Link as LinkIcon, MessageSquare } from 'lucide-react';
import { SubmissionData } from '../types';

interface MusicFormProps {
  onSubmit: (data: SubmissionData) => Promise<void>;
  isSubmitting: boolean;
}

export const MusicForm: React.FC<MusicFormProps> = ({ onSubmit, isSubmitting }) => {
  const [url, setUrl] = useState('');
  const [note, setNote] = useState('');
  const [username, setUsername] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    await onSubmit({
      url,
      note,
      username: isAnonymous ? 'Anonymous' : (username || 'Music Lover'),
      isAnonymous
    });

    // Reset specific fields but maybe keep username if not anon for convenience
    setUrl('');
    setNote('');
  };

  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 shadow-xl backdrop-blur-sm mb-8">
      <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">💿</span> Drop a Track
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* URL Input */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <LinkIcon className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
          </div>
          <input
            type="text" // generic text to allow "Artist - Song" format if user prefers, though URL is better
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste a Spotify, YouTube, or SoundCloud link..."
            className="block w-full pl-10 pr-3 py-3 border border-slate-600 rounded-xl leading-5 bg-slate-900 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all shadow-inner"
            required
            disabled={isSubmitting}
          />
        </div>

        {/* Note Input */}
        <div className="relative group">
           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MessageSquare className="h-5 w-5 text-slate-400 group-focus-within:text-pink-400 transition-colors" />
          </div>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Why is this a banger? (Optional)"
            className="block w-full pl-10 pr-3 py-3 border border-slate-600 rounded-xl leading-5 bg-slate-900 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 sm:text-sm transition-all shadow-inner"
            disabled={isSubmitting}
          />
        </div>

        {/* User Identity Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
          <div className="flex-1 w-full sm:w-auto">
            {!isAnonymous ? (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Your Display Name"
                  className="block w-full pl-9 pr-3 py-2 border border-slate-600 rounded-lg leading-5 bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                  disabled={isSubmitting}
                />
              </div>
            ) : (
              <div className="flex items-center gap-2 text-slate-400 py-2 px-1">
                <Ghost className="w-5 h-5" />
                <span className="text-sm italic">Posting anonymously</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
             <label className="flex items-center cursor-pointer select-none">
              <div className="relative">
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={isAnonymous} 
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  disabled={isSubmitting}
                />
                <div className={`block w-10 h-6 rounded-full transition-colors ${isAnonymous ? 'bg-indigo-600' : 'bg-slate-600'}`}></div>
                <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${isAnonymous ? 'transform translate-x-4' : ''}`}></div>
              </div>
              <div className="ml-3 text-sm text-slate-300 font-medium">
                Go Anon
              </div>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
            isSubmitting 
              ? 'bg-slate-600 cursor-not-allowed opacity-75' 
              : 'bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500'
          }`}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Vibes...
            </>
          ) : (
            <>
              Share with the World <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};