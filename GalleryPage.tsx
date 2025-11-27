import React, { useState } from 'react';
import { Plus, X, Image as ImageIcon, MessageSquare, Star, Trash2, Upload } from 'lucide-react';

type Category = 'All' | 'Wedding' | 'Corporate' | 'Club' | 'Testimonial';

interface GalleryItem {
  id: string;
  type: Exclude<Category, 'All'>;
  url: string;
  title: string;
  description?: string; // For testimonials
  rating?: number; // For testimonials
}

const INITIAL_ITEMS: GalleryItem[] = [
  {
    id: '1',
    type: 'Wedding',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070',
    title: 'Sarah & Mike\'s First Dance'
  },
  {
    id: '2',
    type: 'Club',
    url: 'https://images.unsplash.com/photo-1571266028243-371695039980?q=80&w=2070',
    title: 'Neon Nights at The Void'
  },
  {
    id: '3',
    type: 'Corporate',
    url: 'https://images.unsplash.com/photo-1505373877841-8d43f703fb8f?q=80&w=2070',
    title: 'Tech Summit Afterparty'
  },
  {
    id: '4',
    type: 'Testimonial',
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200',
    title: 'Alice Johnson',
    description: "YADI Entertainment absolutely killed it at our wedding! The transition from dinner to dance floor was seamless. The lighting design transformed our venue completely.",
    rating: 5
  },
  {
    id: '5',
    type: 'Club',
    url: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=2070',
    title: 'Summer Festival Main Stage'
  },
  {
    id: '6',
    type: 'Wedding',
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069',
    title: 'Elegant Reception Setup'
  }
];

export const GalleryPage: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL_ITEMS);
  const [activeTab, setActiveTab] = useState<Category>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newItem, setNewItem] = useState<{
    type: Exclude<Category, 'All'>;
    url: string;
    title: string;
    description: string;
  }>({
    type: 'Wedding',
    url: '',
    title: '',
    description: ''
  });

  const filteredItems = activeTab === 'All' 
    ? items 
    : items.filter(item => item.type === activeTab);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.url || !newItem.title) return;

    const item: GalleryItem = {
      id: Math.random().toString(36).substr(2, 9),
      type: newItem.type,
      url: newItem.url,
      title: newItem.title,
      description: newItem.type === 'Testimonial' ? newItem.description : undefined,
      rating: newItem.type === 'Testimonial' ? 5 : undefined
    };

    setItems([item, ...items]);
    setIsModalOpen(false);
    setNewItem({ type: 'Wedding', url: '', title: '', description: '' });
  };

  const handleDelete = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-12 pb-24 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">
            Event <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Gallery</span>
          </h1>
          <p className="text-slate-400 max-w-xl">
            Explore our visual history. From intimate weddings to massive festival stages, see how we bring the vibe to life.
          </p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:scale-105"
        >
          <Plus size={20} /> Add Media
        </button>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto mb-10 overflow-x-auto">
        <div className="flex space-x-2 min-w-max pb-2">
          {['All', 'Wedding', 'Corporate', 'Club', 'Testimonial'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as Category)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all border ${
                activeTab === tab 
                  ? 'bg-white text-slate-900 border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
                  : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
        {filteredItems.map((item) => (
          <div key={item.id} className="group relative bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            
            {/* Delete Button (Hover) */}
            <button 
              onClick={() => handleDelete(item.id)}
              className="absolute top-3 right-3 z-20 bg-red-500/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 text-white"
            >
              <Trash2 size={16} />
            </button>

            {item.type === 'Testimonial' ? (
              // Testimonial Card Layout
              <div className="p-8 flex flex-col h-full min-h-[300px] bg-gradient-to-br from-slate-900 to-slate-800">
                <div className="flex items-center gap-4 mb-6">
                  <img src={item.url} alt={item.title} className="w-16 h-16 rounded-full object-cover border-2 border-purple-500 shadow-lg" />
                  <div>
                    <h3 className="font-bold text-white text-lg">{item.title}</h3>
                    <div className="flex gap-1">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex-grow relative">
                   <MessageSquare className="absolute -top-2 -left-2 text-slate-700 opacity-20 w-12 h-12 transform -scale-x-100" />
                   <p className="text-slate-300 italic leading-relaxed relative z-10">"{item.description}"</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-between items-center text-xs text-slate-500 font-mono">
                  <span>VERIFIED CLIENT</span>
                  <span className="text-purple-400 uppercase">Testimonial</span>
                </div>
              </div>
            ) : (
              // Image Card Layout
              <div className="relative aspect-[4/3] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 z-10"></div>
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <span className="inline-block px-2 py-1 rounded bg-purple-600/80 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-white mb-2">
                    {item.type}
                  </span>
                  <h3 className="text-white font-bold text-xl leading-tight group-hover:text-purple-200 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20 text-slate-500">
          <ImageIcon className="mx-auto w-16 h-16 mb-4 opacity-20" />
          <p>No items found in this category.</p>
        </div>
      )}

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Add to Gallery</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddItem} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Wedding', 'Corporate', 'Club', 'Testimonial'].map(type => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setNewItem({...newItem, type: type as any})}
                      className={`py-2 px-3 rounded-lg text-sm font-medium border transition-all ${
                        newItem.type === type 
                          ? 'bg-purple-600 border-purple-500 text-white' 
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">
                  {newItem.type === 'Testimonial' ? 'Client Photo URL' : 'Image URL'}
                </label>
                <input 
                  type="text" 
                  value={newItem.url}
                  onChange={e => setNewItem({...newItem, url: e.target.value})}
                  placeholder="https://..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-purple-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">
                  {newItem.type === 'Testimonial' ? 'Client Name' : 'Caption / Title'}
                </label>
                <input 
                  type="text" 
                  value={newItem.title}
                  onChange={e => setNewItem({...newItem, title: e.target.value})}
                  placeholder={newItem.type === 'Testimonial' ? "e.g. Jane Doe" : "e.g. Summer Vibes"}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-purple-500 outline-none"
                />
              </div>

              {newItem.type === 'Testimonial' && (
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Review</label>
                  <textarea 
                    value={newItem.description}
                    onChange={e => setNewItem({...newItem, description: e.target.value})}
                    placeholder="What did they say?"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-purple-500 outline-none h-24"
                  />
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-white text-slate-900 font-bold py-3 rounded-lg mt-4 hover:bg-slate-200 transition-colors flex justify-center items-center gap-2"
              >
                <Upload size={18} /> Publish to Gallery
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};