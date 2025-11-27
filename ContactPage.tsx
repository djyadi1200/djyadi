
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
  {
    q: "How far in advance should I book?",
    a: "We recommend booking 9-12 months in advance for weddings and 3-6 months for corporate events to ensure availability."
  },
  {
    q: "Do you travel for destination events?",
    a: "Yes! YADI Entertainment travels globally. Travel fees are calculated based on location and equipment requirements."
  },
  {
    q: "Can I provide my own playlist?",
    a: "Absolutely. We love collaboration. You can provide must-play and do-not-play lists, and our DJs will mix them with crowd-reading expertise."
  },
  {
    q: "Is lighting included?",
    a: "Basic dance floor lighting is included in all packages. Up-lighting, pin-spotting, and custom projection mapping are available as add-ons."
  }
];

export const ContactPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-slate-950 pt-12 pb-24">
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">
          Let's Make It <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Legendary</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Ready to start planning? Drop us a line, or use our AI chatbot for instant answers.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Column: Info & FAQ */}
        <div className="space-y-12">
          {/* Contact Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              <Mail className="text-purple-500 mb-4" size={24} />
              <h3 className="font-bold text-white mb-1">Email Us</h3>
              <p className="text-slate-400 text-sm">booking@yadient.com</p>
              <p className="text-slate-400 text-sm">press@yadient.com</p>
            </div>
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              <Phone className="text-cyan-500 mb-4" size={24} />
              <h3 className="font-bold text-white mb-1">Call Us</h3>
              <p className="text-slate-400 text-sm">(555) 123-4567</p>
              <p className="text-slate-500 text-xs mt-1">Mon-Fri, 9am - 6pm EST</p>
            </div>
          </div>

          {/* Socials */}
          <div className="flex gap-4">
            <a href="#" className="flex-1 bg-gradient-to-r from-purple-900/50 to-purple-800/50 border border-purple-500/30 p-4 rounded-xl flex items-center justify-center gap-2 hover:bg-purple-900 transition-colors group">
              <Instagram className="text-white group-hover:scale-110 transition-transform" />
              <span className="text-white font-bold">Follow Our Vibe</span>
            </a>
            <a href="#" className="flex-1 bg-gradient-to-r from-blue-900/50 to-blue-800/50 border border-blue-500/30 p-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-900 transition-colors group">
              <Facebook className="text-white group-hover:scale-110 transition-transform" />
              <span className="text-white font-bold">Community</span>
            </a>
          </div>

          {/* FAQ Section */}
          <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <HelpCircle className="text-slate-500" /> Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="border-b border-slate-800 pb-4 last:border-0 last:pb-0">
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex justify-between items-center text-left text-slate-200 font-medium hover:text-purple-400 transition-colors"
                  >
                    {faq.q}
                    {openFaq === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {openFaq === idx && (
                    <p className="mt-3 text-slate-400 text-sm leading-relaxed animate-fade-in">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px] -z-0 pointer-events-none"></div>
          
          <h2 className="text-2xl font-bold text-white mb-6 relative z-10">Send a Message</h2>
          <form className="space-y-6 relative z-10">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Name</label>
                <input type="text" className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-purple-500 outline-none transition-colors" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email</label>
                <input type="email" className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-purple-500 outline-none transition-colors" placeholder="email@example.com" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
               <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Event Date</label>
                <input type="date" className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-purple-500 outline-none transition-colors [color-scheme:dark]" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Type</label>
                <select className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-purple-500 outline-none transition-colors">
                  <option>Wedding</option>
                  <option>Corporate</option>
                  <option>Festival</option>
                  <option>Private Party</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Message / Details</label>
              <textarea className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-purple-500 outline-none transition-colors h-32" placeholder="Tell us about your vibe..." />
            </div>

            <button type="button" onClick={() => alert("Message sent!")} className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-lg shadow-lg shadow-purple-900/20 transition-all transform active:scale-[0.98] flex justify-center items-center gap-2">
              <Send size={18} /> Send Inquiry
            </button>
          </form>
        </div>
      </div>

      {/* Map Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden h-80 relative flex items-center justify-center group">
          {/* Faux Map Background */}
          <div className="absolute inset-0 opacity-30 grayscale hover:grayscale-0 transition-all duration-700" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}></div>
          <div className="absolute inset-0 bg-slate-950/20 pointer-events-none"></div>
          
          <div className="relative z-10 bg-slate-900/90 backdrop-blur p-6 rounded-xl border border-slate-700 text-center shadow-2xl transform transition-transform group-hover:-translate-y-2">
            <MapPin className="mx-auto text-purple-500 mb-2" size={32} />
            <h3 className="font-bold text-white text-lg">HQ Location</h3>
            <p className="text-slate-400">123 Vinyl Ave, Sound City</p>
            <p className="text-slate-500 text-xs mt-2">Serving Global Events</p>
            <button className="mt-4 text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors">
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
