import React from 'react';
import { MusicPost } from '../types';
import { ExternalLink, User, Ghost, Clock, Music4, Sparkles, Disc } from 'lucide-react';

interface FeedProps {
  posts: MusicPost[];
}

const FeedItem: React.FC<{ post: MusicPost }> = ({ post }) => {
  const isYoutube = post.url.includes('youtube') || post.url.includes('youtu.be');
  const isSpotify = post.url.includes('spotify');
  
  const getBrandColor = () => {
    if (isYoutube) return 'text-red-400';
    if (isSpotify) return 'text-green-400';
    return 'text-indigo-400';
  };

  const formattedTime = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }).format(new Date(post.timestamp));

  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-5 hover:bg-slate-800/60 transition-all duration-300 group hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-500/30">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full ${post.isAnonymous ? 'bg-slate-700 text-slate-400' : 'bg-gradient-to-br from-indigo-500 to-purple-500 text-white'}`}>
            {post.isAnonymous ? <Ghost className="w-5 h-5" /> : <User className="w-5 h-5" />}
          </div>
          <div>
            <h3 className={`font-bold text-sm ${post.isAnonymous ? 'text-slate-400 italic' : 'text-slate-200'}`}>
              {post.username}
            </h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-3 h-3" />
              {formattedTime}
            </div>
          </div>
        </div>
        {post.analysis?.genre && (
          <span className="px-2 py-1 bg-slate-900/80 rounded-md text-xs font-mono text-indigo-300 border border-indigo-500/20">
            {post.analysis.genre}
          </span>
        )}
      </div>

      <div className="mb-4">
        <a 
          href={post.url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-2 text-lg font-medium text-white hover:text-indigo-400 transition-colors break-all"
        >
          <Disc className={`w-5 h-5 ${getBrandColor()} ${isSpotify || isYoutube ? '' : 'animate-spin-slow'}`} />
          <span className="line-clamp-1">{post.url}</span>
          <ExternalLink className="w-4 h-4 opacity-50" />
        </a>
        {post.note && (
          <p className="mt-2 text-slate-300 text-sm border-l-2 border-slate-600 pl-3 italic">
            "{post.note}"
          </p>
        )}
      </div>

      {post.analysis && (
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <Music4 className="w-24 h-24" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-xs font-bold text-yellow-500 uppercase tracking-wider">AI Vibe Check</span>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium text-slate-200">
                 <span className="text-base mr-1">{post.analysis.mood.split(' ')[0]}</span>
                 <span className="text-indigo-200">{post.analysis.mood.split(' ').slice(1).join(' ')}</span>
              </p>
              <p className="text-xs text-slate-400 font-mono leading-relaxed">
                {post.analysis.commentary}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const Feed: React.FC<FeedProps> = ({ posts }) => {
  if (posts.length === 0) {
    return (
      <div className="text-center py-20 opacity-50">
        <Disc className="w-16 h-16 mx-auto mb-4 text-slate-600 animate-spin" style={{ animationDuration: '3s' }} />
        <p className="text-slate-400 text-lg">No tracks yet. Be the first to drop the beat!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2 px-1">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Recent Drops</h2>
        <span className="text-xs text-slate-600 font-mono">{posts.length} tracks shared</span>
      </div>
      <div className="space-y-4">
        {posts.map((post) => (
          <FeedItem key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};