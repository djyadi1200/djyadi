
import React, { useState } from 'react';
import { Disc, Music, Headphones, Speaker, Link as LinkIcon, CheckCircle, ArrowRight, UploadCloud } from 'lucide-react';

// Reusing the Visualizer for consistency
const AudioVisualizer = () => (
  <div className="flex items-end gap-1 h-12 md:h-16 opacity-80">
    {[...Array(8)].map((_, i) => (
      <div 
        key={i} 
        className="w-2 md:w-3 bg-gradient-to-t from-purple-600 to-cyan-400 rounded-t-sm animate-pulse"
        style={{ 
          height: `${30 + Math.random() * 70}%`, 
          animation: `pulse 0.8s ease-in-out infinite alternate`,
          animationDelay: `${i * 0.1}s`
        }} 
      />
    ))}
  </div>
);

export const MusicPage: React.FC = () => {
  const [playlistLink, setPlaylistLink] = useState('');
  const [clientName, setClientName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playlistLink) return;
    setIsSubmitted(true);
    // In a real app, this would save to the DB
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-12 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <span className="text-cyan-500 font-bold tracking-widest text-sm uppercase mb-2 block animate-pulse">
          Sonic Excellence
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Music</span> Experience
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          We believe in the power of perfect timing, crystal clear audio, and the right track at the right moment.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Feature 1: Curated Mixes */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute inset-0 bg-purple-600/20 blur-3xl rounded-full"></div>
            <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-2xl transform rotate-1 hover:rotate-0 transition-all duration-500">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-cyan-500 p-4 rounded-full shadow-lg">
                  <Headphones size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Curated Mixes</h3>
                  <p className="text-purple-400 text-sm font-mono uppercase">AI-Enhanced Selection</p>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed mb-6">
                Our sets are never generic. We use advanced library management and years of crate-digging experience to weave together genres seamlessly. From 90s Hip Hop to Modern House, we read the crowd and drop the perfect beat.
              </p>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <AudioVisualizer />
                <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono uppercase">
                  <span>Now Playing</span>
                  <span>Your Vibe</span>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-black text-white mb-4">Not Just a Playlist. <br/><span className="text-purple-500">A Journey.</span></h2>
            <p className="text-slate-400 text-lg mb-6">
              A playlist is static. A DJ set is alive. We manipulate energy levels, create tension and release, and ensure every transition is buttery smooth.
            </p>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Beat-matching & Harmonic Mixing</li>
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Zero dead air between songs</li>
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Live mashups and remixes</li>
            </ul>
          </div>
        </div>

        {/* Feature 2: Pro Audio Rig */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-black text-white mb-4">Crystal Clear <br/><span className="text-cyan-500">Audio Engineering</span></h2>
            <p className="text-slate-400 text-lg mb-6">
              Great music sounds terrible on bad speakers. We invest heavily in tour-grade QSC and RCF sound systems that deliver punchy bass and crisp highs without hurting your ears.
            </p>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> High-fidelity Subwoofers</li>
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Wireless Microphones (Shure/Sennheiser)</li>
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-green-500" /> Backup systems on-site</li>
            </ul>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-cyan-600/20 blur-3xl rounded-full"></div>
             <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-2xl transform -rotate-1 hover:rotate-0 transition-all duration-500">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-gradient-to-br from-pink-500 to-orange-500 p-4 rounded-full shadow-lg">
                    <Speaker size={32} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Pro Audio Rig</h3>
                    <p className="text-orange-400 text-sm font-mono uppercase">Tour-Grade Equipment</p>
                  </div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" 
                  alt="Sound System" 
                  className="w-full h-48 object-cover rounded-lg mb-4 border border-slate-800 opacity-80"
                />
                <p className="text-slate-300 leading-relaxed text-sm">
                  We scale our sound to your venue. Whether it's a cozy room or a ballroom for 500, the acoustic footprint is calculated for optimal clarity.
                </p>
             </div>
          </div>
        </div>

        {/* Feature 3: Client Playlist Portal */}
        <div className="mt-24">
          <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="grid md:grid-cols-2 gap-12 relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/30 text-green-400 text-xs font-bold uppercase mb-4 border border-green-500/20">
                  <LinkIcon size={12} /> Client Portal
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Upload Your Vibe</h2>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  Have a playlist on Spotify, Apple Music, or Tidal? Share it with us directly. 
                  We analyze your tracks to understand your taste and build the rest of the night around your favorites.
                </p>
                <div className="flex flex-col gap-4">
                   <div className="flex items-center gap-3 text-slate-400 text-sm">
                      <Music size={18} className="text-green-500" /> Spotify
                   </div>
                   <div className="flex items-center gap-3 text-slate-400 text-sm">
                      <Music size={18} className="text-pink-500" /> Apple Music
                   </div>
                   <div className="flex items-center gap-3 text-slate-400 text-sm">
                      <Music size={18} className="text-white" /> Tidal / SoundCloud
                   </div>
                </div>
              </div>

              <div className="bg-slate-950/50 backdrop-blur border border-slate-800 rounded-2xl p-6 md:p-8">
                {isSubmitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-8 animate-fade-in">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Received!</h3>
                    <p className="text-slate-400">Thanks, {clientName}. Yadi has been notified and will review your tracks shortly.</p>
                    <button onClick={() => setIsSubmitted(false)} className="mt-6 text-sm text-purple-400 font-bold hover:text-white">Submit another link</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-xl font-bold text-white mb-2">Import Playlist</h3>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Your Name</label>
                      <input 
                        type="text" 
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Groom / Event Planner"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-green-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Playlist URL</label>
                      <div className="relative">
                        <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input 
                          type="url" 
                          required
                          value={playlistLink}
                          onChange={(e) => setPlaylistLink(e.target.value)}
                          placeholder="https://open.spotify.com/playlist/..."
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 pl-10 text-white focus:border-green-500 outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Notes (Optional)</label>
                      <textarea 
                        placeholder="Any specific tracks that are must-plays?"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-green-500 outline-none h-24"
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-green-500/20"
                    >
                      <UploadCloud size={20} /> Send to DJ
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
