
import React from 'react';
import { Sparkles, Cloud, Camera, Speaker, Zap, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const UPGRADES = [
  {
    id: 'cold-sparks',
    title: 'Cold Sparks Machine',
    price: '$350 / pair',
    description: 'Create a breathtaking "firework" effect that is completely safe, cool to the touch, and indoor-approved. Perfect for grand entrances and the first dance.',
    image: 'https://images.unsplash.com/photo-1514525253440-b393452e3726?q=80&w=2074&auto=format&fit=crop',
    icon: <Sparkles className="text-yellow-400" size={32} />,
    popular: true
  },
  {
    id: 'nimbus',
    title: 'Nimbus "Dancing on Clouds"',
    price: '$400',
    description: 'A professional dry ice effect that blankets the floor in thick, low-lying white fog. Makes your first dance look like a fairy tale scene.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop', // Reusing wedding img as placeholder for fog
    icon: <Cloud className="text-cyan-400" size={32} />
  },
  {
    id: 'photobooth',
    title: '360° Glam Booth',
    price: '$800 / 4 hrs',
    description: 'The viral red-carpet experience. A slow-motion rotating camera captures your guests in 360 degrees. Includes instant sharing station and props.',
    image: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=2070&auto=format&fit=crop', 
    icon: <Camera className="text-pink-400" size={32} />,
    popular: true
  },
  {
    id: 'big-sound',
    title: 'The Festival Rig (Big Sound)',
    price: '$1,200',
    description: 'Double the subwoofers, line-array towers, and front-fill speakers. Designed for events with 300+ guests or those who want chest-thumping bass.',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop',
    icon: <Speaker className="text-purple-400" size={32} />
  },
  {
    id: 'co2',
    title: 'CO2 Cryo Jets',
    price: '$250 / jet',
    description: 'High-energy blasts of cold white fog that vanish instantly. The ultimate club effect for beat drops and hype moments.',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2070&auto=format&fit=crop',
    icon: <Zap className="text-blue-400" size={32} />
  },
  {
    id: 'uplighting',
    title: 'Wireless Uplighting',
    price: '$40 / light',
    description: 'Transform your venue\'s architecture with computer-controlled LED pillars. We can match your wedding colors or sync them to the music.',
    image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=2070&auto=format&fit=crop',
    icon: <Star className="text-orange-400" size={32} />
  }
];

export const UpgradesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 pt-12 pb-24">
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <span className="text-purple-500 font-bold tracking-widest text-sm uppercase mb-2 block animate-pulse">
          Add-Ons & Extras
        </span>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tighter">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-purple-500 to-cyan-400 text-glow">Wow Factory</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Take your event from great to legendary. These premium production upgrades are designed to create viral moments and unforgettable atmospheres.
        </p>
      </div>

      {/* Upgrades Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {UPGRADES.map((item) => (
          <div key={item.id} className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-purple-500 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] flex flex-col h-full">
            {/* Image Area */}
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80 z-10"></div>
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter saturate-0 group-hover:saturate-100" 
              />
              
              {/* Badges */}
              {item.popular && (
                <div className="absolute top-4 right-4 z-20 bg-yellow-500 text-black text-xs font-black uppercase px-3 py-1 rounded shadow-lg flex items-center gap-1">
                  <Star size={12} fill="black" /> Popular Choice
                </div>
              )}
              
              <div className="absolute bottom-4 left-4 z-20 p-3 bg-slate-950/80 backdrop-blur rounded-xl border border-slate-700 group-hover:border-purple-500 transition-colors">
                {item.icon}
              </div>
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-white leading-tight group-hover:text-purple-300 transition-colors">
                  {item.title}
                </h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                {item.description}
              </p>
              
              <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
                <div className="text-white font-mono font-bold">
                  {item.price}
                </div>
                <Link to="/book" className="text-purple-400 font-bold uppercase text-xs tracking-wider flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                  Add to Quote <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 mt-24">
        <div className="bg-gradient-to-r from-purple-900/50 to-cyan-900/50 border border-purple-500/30 rounded-3xl p-10 text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
           <div className="relative z-10">
             <h2 className="text-3xl font-black text-white mb-4">Not Sure What You Need?</h2>
             <p className="text-slate-300 mb-8 max-w-xl mx-auto">
               Our AI Booking Assistant can recommend the perfect upgrades based on your venue size and guest count.
             </p>
             <Link to="/book" className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-200 px-8 py-4 rounded-lg font-bold transition-all shadow-lg hover:shadow-white/20">
               <Zap size={20} className="text-purple-600" /> Launch Booking Wizard
             </Link>
           </div>
        </div>
      </div>
    </div>
  );
};
