import React, { useState } from 'react';
import { ShoppingCart, Minus, Plus, Trash2, ShoppingBag, CreditCard, Loader2 } from 'lucide-react';
import { Product, CartItem, ProductVariant } from '../types';

const PRODUCTS: Product[] = [
  {
    id: 'tshirt-001',
    name: 'YADI Official Tee',
    price_cents: 3000,
    currency: 'usd',
    img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1600&auto=format&fit=crop',
    desc: 'Premium heavyweight cotton with neon puff print logo.',
    variants: [
      { sku: 'S', label: 'Small' },
      { sku: 'M', label: 'Medium' },
      { sku: 'L', label: 'Large' },
      { sku: 'XL', label: 'XL' }
    ]
  },
  {
    id: 'hoodie-001',
    name: 'Night Owl Hoodie',
    price_cents: 5500,
    currency: 'usd',
    img: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1600&auto=format&fit=crop',
    desc: 'Oversized fit, drop shoulder, glow-in-the-dark back print.',
    variants: [
      { sku: 'S', label: 'Small' },
      { sku: 'M', label: 'Medium' },
      { sku: 'L', label: 'Large' },
      { sku: 'XL', label: 'XL' }
    ]
  },
  {
    id: 'hat-001',
    name: 'Snapback Cap',
    price_cents: 2500,
    currency: 'usd',
    img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1600&auto=format&fit=crop',
    desc: 'Structured 5-panel cap with 3D embroidery.',
    variants: [{ sku: 'one', label: 'One Size' }]
  },
  {
    id: 'usb-001',
    name: 'Curated Mix USB',
    price_cents: 2500,
    currency: 'usd',
    img: 'https://images.unsplash.com/photo-1622340243444-16a7516d03d3?q=80&w=1600&auto=format&fit=crop',
    desc: '32GB Crystal drive loaded with 5 exclusive hour-long sets.',
    variants: [{ sku: 'usb-32', label: '32GB' }]
  }
];

export const MerchPage: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const addToCart = (product: Product, variant: ProductVariant, qty: number = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id && i.variant === variant.sku);
      if (existing) {
        return prev.map(i => i.id === product.id && i.variant === variant.sku ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price_cents: product.price_cents,
        currency: product.currency,
        variant: variant.sku,
        variant_label: variant.label,
        qty
      }];
    });
  };

  const updateQty = (index: number, newQty: number) => {
    if (newQty < 1) return;
    setCart(prev => prev.map((it, idx) => idx === index ? { ...it, qty: newQty } : it));
  };

  const removeItem = (index: number) => {
    setCart(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('In a real app, this would redirect to Stripe Checkout.');
    }, 1500);
  };

  const total = cart.reduce((acc, item) => acc + item.price_cents * item.qty, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-purple-500 font-bold tracking-widest text-sm uppercase mb-2 block">Official Gear</span>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter">
            YADI <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Merch</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Wear the vibe. Limited edition drops and essential accessories for the nightlife enthusiast.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Product Grid */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>

          {/* Cart Sidebar (Sticky) */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sticky top-24 shadow-2xl">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ShoppingCart className="text-purple-400" /> Your Cart
              </h3>

              {cart.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-slate-800 rounded-lg">
                  <ShoppingBag className="mx-auto w-12 h-12 text-slate-700 mb-3" />
                  <p className="text-slate-500">Your bag is empty.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {cart.map((item, idx) => (
                      <div key={`${item.id}-${item.variant}`} className="flex gap-4 bg-slate-950/50 p-3 rounded-lg border border-slate-800">
                        <div className="flex-1">
                          <h4 className="font-bold text-sm text-slate-200">{item.name}</h4>
                          <span className="text-xs text-purple-400 bg-purple-900/20 px-1.5 py-0.5 rounded uppercase tracking-wider">
                            {item.variant_label}
                          </span>
                          <div className="mt-2 text-sm font-medium text-slate-300">
                            ${(item.price_cents / 100).toFixed(2)}
                          </div>
                        </div>
                        
                        <div className="flex flex-col items-end justify-between">
                          <button 
                            onClick={() => removeItem(idx)}
                            className="text-slate-600 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                          
                          <div className="flex items-center gap-2 bg-slate-900 rounded-lg p-1 border border-slate-800">
                            <button 
                              onClick={() => updateQty(idx, item.qty - 1)}
                              className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-white"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                            <button 
                              onClick={() => updateQty(idx, item.qty + 1)}
                              className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-white"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-slate-800">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-400">Subtotal</span>
                      <span className="font-bold text-lg">${(total / 100).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-slate-400">Shipping</span>
                      <span className="text-green-400 text-sm">Calculated at checkout</span>
                    </div>
                    
                    <button
                      onClick={handleCheckout}
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white py-4 rounded-lg font-bold shadow-lg shadow-purple-900/20 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
                    >
                      {loading ? <Loader2 className="animate-spin" /> : <CreditCard size={20} />}
                      Checkout
                    </button>
                    <p className="text-center text-xs text-slate-600 mt-4 flex items-center justify-center gap-2">
                       <span className="w-2 h-2 bg-green-500 rounded-full"></span> Secure Payments via Stripe
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product; onAdd: (p: Product, v: ProductVariant) => void }> = ({ product, onAdd }) => {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);

  return (
    <div className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] flex flex-col">
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60 z-10"></div>
        <img 
          src={product.img} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-4 right-4 z-20 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700">
          <span className="font-bold text-white">${(product.price_cents / 100).toFixed(2)}</span>
        </div>
      </div>
      
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">{product.desc}</p>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2 block">Select Option</label>
            <div className="flex flex-wrap gap-2">
              {product.variants.map(v => (
                <button
                  key={v.sku}
                  onClick={() => setSelectedVariant(v)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${
                    selectedVariant.sku === v.sku 
                      ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-900/50' 
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
          
          <button 
            onClick={() => onAdd(product, selectedVariant)}
            className="w-full bg-slate-800 hover:bg-white hover:text-slate-900 text-white py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 group-hover:bg-purple-600 group-hover:text-white"
          >
            <ShoppingBag size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};