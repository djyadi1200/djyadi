
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Mic2, Calendar, LayoutDashboard, Menu, X, Instagram, Facebook, Mail, Disc, Headphones, Speaker, Music2, ArrowRight, User, ShoppingBag, Sparkles } from 'lucide-react';
import { BookingWizard } from './components/BookingWizard';
import { CrmDashboard } from './components/CrmDashboard';
import { GalleryPage } from './components/GalleryPage';
import { MerchPage } from './components/MerchPage';
import { BlogPage } from './components/BlogPage';
import { ContactPage } from './components/ContactPage';
import { AiBlueprintPage } from './components/AiBlueprintPage';
import { ChatBot } from './components/ChatBot';
import { UpgradesPage } from './components/UpgradesPage';
import { MusicPage } from './components/MusicPage';

// --- Visualizer Component ---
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

// --- Hero Component ---
const Hero = () => (
  <div className="relative bg-slate-950 text-white overflow-hidden min-h-[90vh] flex items-center">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1571266028243-371695039980?q=80&w=2070&auto=format&fit=crop" 
        alt="DJ Deck and Crowd" 
        className="w-full h-full object-cover opacity-40"
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-purple-900/20"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
    </div>
    
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row items-center gap-16">
      
      {/* Text Content */}
      <div className="lg:w-1/2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/50 border border-purple-500/30 text-purple-300 text-sm font-medium mb-6 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Now Booking for 2026 Season
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
          SET THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 text-glow">VIBE</span> <br />
          <span className="text-white">NOT JUST THE LIST</span>
        </h1>
        
        <p className="text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light border-l-4 border-purple-600 pl-6">
          Premium DJ services, master MCs, and immersive production.
          From intimate weddings to massive festivals, we bring 30 years of sonic excellence.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/book" className="group bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-lg font-bold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(147,51,234,0.5)] flex items-center justify-center gap-2">
            START YOUR BOOKING
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
          <Link to="/music" className="bg-slate-800/50 hover:bg-slate-700/50 backdrop-blur-sm border border-slate-600 hover:border-white/50 text-white px-8 py-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
            <Headphones size={20} /> MUSIC & PLAYLISTS
          </Link>
        </div>
      </div>
      
      {/* Hero Image Only (Clean) */}
      <div className="lg:w-1/2 relative mt-16 lg:mt-0 flex justify-center lg:justify-end">
        <div className="relative">
            {/* DJ Image */}
            <div className="relative z-10 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-slate-800/50 group">
                <div className="absolute inset-0 bg-purple-900/10 mix-blend-overlay z-10"></div>
                <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop" 
                    alt="DJ Yadi - Sharply Dressed" 
                    className="w-full h-[600px] object-cover object-top transform group-hover:scale-105 transition-transform duration-700" 
                />
                {/* Name Tag overlay */}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-slate-950 to-transparent p-6 pt-24 z-20">
                    <h3 className="text-white font-bold text-2xl">DJ Yadi</h3>
                    <p className="text-purple-400 font-medium">Founder & Lead Talent</p>
                </div>
            </div>
            
            {/* Decorative background circle to frame image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] border border-slate-700/30 rounded-full -z-0 rotate-12"></div>
        </div>
      </div>

    </div>
  </div>
);

// --- Services Component ---
const ServicesSection = () => (
  <div className="bg-slate-950 py-24 relative overflow-hidden">
    {/* Background globs */}
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[100px] pointer-events-none"></div>
    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[100px] pointer-events-none"></div>

    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">
          Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Services</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          We don't just play music. We design soundscapes and visual experiences tailored to the unique energy of your event.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          { 
            title: 'Weddings', 
            icon: <Disc size={40} className="text-purple-400" />,
            desc: 'From the ceremony to the last dance, we curate the perfect soundtrack for your love story.', 
            img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop' 
          },
          { 
            title: 'Corporate Events', 
            icon: <Mic2 size={40} className="text-cyan-400" />,
            desc: 'Professional AV and entertainment that aligns with your brand and engages your team.', 
            img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop' 
          },
          { 
            title: 'Festivals & Clubs', 
            icon: <Speaker size={40} className="text-pink-400" />,
            desc: 'High-energy mixing, massive sound systems, and lighting that transforms venues.', 
            img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop' 
          },
        ].map((s, i) => (
          <div key={i} className="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-purple-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]">
            <div className="h-56 relative overflow-hidden">
              <div className="absolute inset-0 bg-purple-900/40 mix-blend-overlay z-10 group-hover:bg-transparent transition-all duration-500"></div>
              <img src={s.img} alt={s.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="p-8 relative">
              <div className="absolute -top-10 right-6 bg-slate-900 p-4 rounded-xl border border-slate-700 shadow-xl group-hover:scale-110 transition-transform duration-300">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">{s.title}</h3>
              <p className="text-slate-400 leading-relaxed">{s.desc}</p>
              <div className="mt-6">
                <Link to="/services" className="text-purple-400 font-semibold text-sm uppercase tracking-wider flex items-center gap-2 group-hover:gap-4 transition-all">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Upgrades Teaser */}
      <div className="mt-16 text-center">
         <Link to="/upgrades" className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-yellow-500/50 bg-yellow-500/10 text-yellow-400 font-bold uppercase tracking-wider hover:bg-yellow-500 hover:text-black transition-all">
            <Sparkles size={18} /> View "Wow Factory" Upgrades
         </Link>
      </div>
    </div>
  </div>
);

// --- Team Section ---
const TeamSection = () => (
  <div className="bg-slate-900 py-24 border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-tighter">Meet The <span className="text-purple-500">Squad</span></h2>
        <p className="text-slate-400">The talent behind the turntables.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {[
          { name: 'DJ Yadi', role: 'Founder & Lead DJ', bio: '30 years experience performing at weddings, festivals, and corporate events.', img: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=800&auto=format&fit=crop' },
          { name: 'MC Lena', role: 'Master of Ceremonies', bio: 'Professional emcee and event coordinator keeping your timeline on track.', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop' }
        ].map((member, i) => (
          <div key={i} className="flex items-center gap-6 bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-purple-500/30 transition-all">
            <img src={member.img} alt={member.name} className="w-24 h-24 rounded-full object-cover border-2 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)]" />
            <div>
              <h3 className="text-xl font-bold text-white">{member.name}</h3>
              <p className="text-purple-400 text-sm font-medium mb-2 uppercase tracking-wider">{member.role}</p>
              <p className="text-slate-400 text-sm">{member.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- Blog Section (Preview) ---
const BlogPreview = () => (
  <div className="bg-slate-950 py-24 border-t border-slate-900">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Latest <span className="text-cyan-400">News</span></h2>
        </div>
        <Link to="/blog" className="text-slate-400 hover:text-white text-sm font-bold uppercase tracking-wider">View All Posts</Link>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {[
          { title: "How to Choose the Perfect Wedding DJ", date: "Oct 12, 2025", excerpt: "Your DJ can make or break the reception. Here are the 5 key questions you need to ask before booking." },
          { title: "Top 10 Corporate Event Playlists", date: "Sep 28, 2025", excerpt: "From networking hour to the afterparty, curate the right energy for your team with these genre-bending mixes." }
        ].map((post, i) => (
          <Link to="/blog" key={i} className="p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-all group cursor-pointer">
            <span className="text-xs text-slate-500 font-mono mb-3 block">{post.date}</span>
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{post.title}</h3>
            <p className="text-slate-400 leading-relaxed mb-6">{post.excerpt}</p>
            <span className="text-sm font-bold text-white flex items-center gap-2">Read Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></span>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const linkClass = (path: string) => 
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      location.pathname === path 
        ? 'text-purple-400 bg-purple-500/10 border border-purple-500/30' 
        : 'text-slate-300 hover:text-white hover:bg-slate-800'
    }`;

  return (
    <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-cyan-600 rounded-lg flex items-center justify-center text-white shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
                <Music2 size={24} />
              </div>
              <span className="font-bold text-2xl tracking-tighter text-white">YADI<span className="text-purple-400">ENT</span></span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link to="/" className={linkClass('/')}>Home</Link>
            <Link to="/services" className={linkClass('/services')}>Services</Link>
            <Link to="/music" className={linkClass('/music')}>Music</Link>
            <Link to="/upgrades" className={linkClass('/upgrades')}>Upgrades</Link>
            <Link to="/gallery" className={linkClass('/gallery')}>Gallery</Link>
            <Link to="/blog" className={linkClass('/blog')}>Blog</Link>
            <Link to="/merch" className={linkClass('/merch')}>Merch</Link>
            <Link to="/contact" className={linkClass('/contact')}>Contact</Link>
            <Link to="/book" className="ml-6 bg-white text-slate-900 hover:bg-slate-200 px-6 py-2.5 rounded-lg text-sm font-bold transition-all transform hover:scale-105 shadow-lg">
              BOOK NOW
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/services" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800" onClick={() => setIsOpen(false)}>Services</Link>
            <Link to="/music" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800" onClick={() => setIsOpen(false)}>Music</Link>
            <Link to="/upgrades" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800" onClick={() => setIsOpen(false)}>Upgrades</Link>
            <Link to="/gallery" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800" onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link to="/blog" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800" onClick={() => setIsOpen(false)}>Blog</Link>
            <Link to="/merch" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800" onClick={() => setIsOpen(false)}>Merch</Link>
            <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link to="/book" className="block w-full text-center mt-4 px-3 py-3 bg-purple-600 text-white rounded-lg font-bold" onClick={() => setIsOpen(false)}>BOOK NOW</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-slate-800 rounded">
            <Mic2 className="text-purple-400" size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight">YADI ENTERTAINMENT</span>
        </div>
        <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
          Creating unforgettable memories through sound, light, and entertainment excellence since 1995.
        </p>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-slate-200">Quick Links</h4>
        <ul className="space-y-3 text-sm text-slate-400">
          <li><Link to="/" className="hover:text-purple-400 transition-colors">Home</Link></li>
          <li><Link to="/services" className="hover:text-purple-400 transition-colors">Services</Link></li>
          <li><Link to="/upgrades" className="hover:text-purple-400 transition-colors">Upgrades</Link></li>
          <li><Link to="/gallery" className="hover:text-purple-400 transition-colors">Gallery</Link></li>
          <li><Link to="/merch" className="hover:text-purple-400 transition-colors">Merch</Link></li>
          <li><Link to="/book" className="hover:text-purple-400 transition-colors">Booking</Link></li>
          <li><Link to="/blueprint" className="hover:text-purple-400 transition-colors">System Blueprint</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-slate-200">Connect</h4>
        <div className="space-y-3 text-sm text-slate-400">
          <p className="flex items-center gap-3"><Mail size={16} className="text-purple-500" /> booking@yadient.com</p>
          <div className="flex gap-4 mt-6">
            <div className="bg-slate-900 p-2 rounded-lg hover:bg-purple-900/50 hover:text-purple-400 cursor-pointer transition-all border border-slate-800">
              <Instagram size={20} />
            </div>
            <div className="bg-slate-900 p-2 rounded-lg hover:bg-blue-900/50 hover:text-blue-400 cursor-pointer transition-all border border-slate-800">
              <Facebook size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-900 text-center text-slate-600 text-xs font-medium">
      &copy; {new Date().getFullYear()} YADI Entertainment. All rights reserved.
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-950 font-sans text-slate-200">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <ServicesSection />
                <TeamSection />
                <BlogPreview />
              </>
            } />
            <Route path="/services" element={<ServicesSection />} />
            <Route path="/music" element={<MusicPage />} />
            <Route path="/upgrades" element={<UpgradesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/merch" element={<MerchPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blueprint" element={<AiBlueprintPage />} />
            <Route path="/book" element={
              <div className="py-20 px-4 relative">
                {/* Background FX */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-5xl bg-purple-900/10 blur-3xl -z-10 pointer-events-none"></div>
                
                <div className="max-w-3xl mx-auto mb-12 text-center">
                  <span className="text-purple-500 font-bold tracking-widest text-sm uppercase mb-2 block">Let's Get Started</span>
                  <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Secure Your Date</h1>
                  <p className="text-slate-400 text-lg">Tell us about your vibe, get an instant AI-tailored quote, and book your DJ in minutes.</p>
                </div>
                <BookingWizard />
              </div>
            } />
            <Route path="/crm" element={
              <div className="max-w-7xl mx-auto px-4 py-12">
                <CrmDashboard />
              </div>
            } />
          </Routes>
        </main>
        <Footer />
        <ChatBot />
      </div>
    </Router>
  );
};

export default App;
