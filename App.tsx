import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MusicForm } from './components/MusicForm';
import { Feed } from './components/Feed';
import { MusicPost, SubmissionData } from './types';
import { analyzeMusicSubmission } from './services/geminiService';

const DUMMY_DATA: MusicPost[] = [
  {
    id: '1',
    url: 'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT',
    note: 'The ultimate code flow song.',
    username: 'CodeWizard',
    isAnonymous: false,
    timestamp: Date.now() - 3600000,
    analysis: {
      genre: "Synthwave",
      mood: "🌃 Neon Focus",
      commentary: "This track screams 'I hack mainframes for breakfast'. Excellent choice for deep work."
    }
  },
  {
    id: '2',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    username: 'Anonymous',
    isAnonymous: true,
    timestamp: Date.now() - 7200000,
    analysis: {
      genre: "Pop Legend",
      mood: "🕺 Iconic Prank",
      commentary: "You really thought you could sneak this past the AI? Nice try."
    }
  }
];

export default function App() {
  const [posts, setPosts] = useState<MusicPost[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize with some data (simulating persistence or global state)
  useEffect(() => {
    // Check local storage first
    const saved = localStorage.getItem('vibe_share_posts');
    if (saved) {
      setPosts(JSON.parse(saved));
    } else {
      setPosts(DUMMY_DATA);
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem('vibe_share_posts', JSON.stringify(posts));
    }
  }, [posts]);

  const handleSubmission = async (data: SubmissionData) => {
    setIsSubmitting(true);
    
    // Call Gemini API
    const analysis = await analyzeMusicSubmission(data.url, data.note);

    const newPost: MusicPost = {
      id: Date.now().toString(),
      url: data.url,
      note: data.note,
      username: data.username,
      isAnonymous: data.isAnonymous,
      timestamp: Date.now(),
      analysis
    };

    setPosts(prev => [newPost, ...prev]);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-900 text-slate-200">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Form (Sticky on Desktop) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <MusicForm onSubmit={handleSubmission} isSubmitting={isSubmitting} />
              
              <div className="hidden lg:block bg-slate-800/20 rounded-xl p-6 border border-slate-700/30">
                <h3 className="text-slate-400 font-bold mb-2 text-sm">How it works</h3>
                <ul className="text-sm text-slate-500 space-y-2 list-disc list-inside">
                  <li>Paste a link from your favorite music app.</li>
                  <li>Add an optional note about why you like it.</li>
                  <li>Our AI "DJ" listens and rates the vibe.</li>
                  <li>Share anonymously if it's a guilty pleasure.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Feed */}
          <div className="lg:col-span-7">
            <Feed posts={posts} />
          </div>
        </div>
      </main>
    </div>
  );
}