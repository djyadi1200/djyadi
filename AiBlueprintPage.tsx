
import React from 'react';
import { Database, Bot, Zap, Mail, Globe, ShoppingBag, ArrowRight, Server, FileText, Share2, MessageSquare } from 'lucide-react';

export const AiBlueprintPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 pt-12 pb-24 px-4 overflow-hidden relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.9)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.9)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block p-3 rounded-full bg-purple-900/30 border border-purple-500/30 mb-4">
            <Zap className="text-purple-400" size={24} />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">System Architecture</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Visualizing the AI automation pipeline powering YADI Entertainment.
            From lead generation to fulfillment.
          </p>
        </div>

        {/* Blueprint Container */}
        <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl overflow-x-auto">
          <div className="min-w-[900px]">
            
            {/* Lane 1: Inputs */}
            <div className="flex justify-between items-start mb-20 relative">
              <Node icon={<Globe size={24} />} title="Website Forms" sub="Booking / Contact" color="cyan" />
              <Arrow label="Zapier Webhook" />
              <Node icon={<Database size={24} />} title="Airtable / CRM" sub="Central Database" color="blue" />
              <Arrow label="Trigger Automation" />
              <Node icon={<Bot size={24} />} title="AI Assistant" sub="ChatGPT API" color="purple" isMain />
              <Arrow label="Generate Response" />
              <Node icon={<Mail size={24} />} title="Communication" sub="SendGrid / Twilio" color="green" />
            </div>

            {/* Connecting Lines (CSS Magic could go here, simplified for React layout) */}
            <div className="border-t border-slate-800 my-12 relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 px-4 text-slate-500 text-xs font-mono uppercase">Parallel Workflows</span>
            </div>

            {/* Lane 2: Content Engine */}
            <div className="grid grid-cols-3 gap-8">
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 border-dashed">
                <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                  <FileText className="text-pink-500" /> Content Engine
                </h3>
                <div className="space-y-4">
                  <FlowStep text="Weekly Trigger (Monday 9am)" />
                  <FlowStep text="AI Generates Blog Topic & Draft" />
                  <FlowStep text="Human Review (Admin Panel)" />
                  <FlowStep text="Auto-Post to WordPress / React" />
                  <FlowStep text="Sync to Social Media (Buffer)" />
                </div>
              </div>

              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 border-dashed">
                 <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                  <ShoppingBag className="text-orange-500" /> Merch Logic
                </h3>
                <div className="space-y-4">
                  <FlowStep text="Order Received (Stripe)" />
                  <FlowStep text="Update Inventory (Airtable)" />
                  <FlowStep text="AI Writes Thank You Note" />
                  <FlowStep text="Notify Fulfillment Center" />
                </div>
              </div>

              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800 border-dashed">
                 <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                  <MessageSquare className="text-green-500" /> Live Chat
                </h3>
                <div className="space-y-4">
                  <FlowStep text="User Asks Question" />
                  <FlowStep text="Vector Search (Knowledge Base)" />
                  <FlowStep text="LLM Formulates Answer" />
                  <FlowStep text="Return to Widget" />
                  <FlowStep text="Flag Human if Sentiment < 0.3" />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Tech Stack Footer */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50">
           <TechBadge label="React + Vite" />
           <TechBadge label="Tailwind CSS" />
           <TechBadge label="OpenAI GPT-4o" />
           <TechBadge label="Supabase / Postgres" />
        </div>
      </div>
    </div>
  );
};

const Node: React.FC<{icon: React.ReactNode, title: string, sub: string, color: string, isMain?: boolean}> = ({ icon, title, sub, color, isMain }) => {
  const colorClasses = {
    cyan: 'bg-cyan-900/20 border-cyan-500/50 text-cyan-400',
    blue: 'bg-blue-900/20 border-blue-500/50 text-blue-400',
    purple: 'bg-purple-900/20 border-purple-500/50 text-purple-400',
    green: 'bg-green-900/20 border-green-500/50 text-green-400',
    pink: 'bg-pink-900/20 border-pink-500/50 text-pink-400',
  }[color] || 'bg-slate-800 border-slate-700';

  return (
    <div className={`relative z-10 p-6 rounded-2xl border backdrop-blur-md w-64 transition-transform hover:-translate-y-1 ${colorClasses} ${isMain ? 'ring-4 ring-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.3)]' : ''}`}>
      <div className="mb-3">{icon}</div>
      <h3 className="text-white font-bold text-lg">{title}</h3>
      <p className="text-slate-400 text-xs uppercase tracking-wider mt-1">{sub}</p>
    </div>
  );
};

const Arrow: React.FC<{label: string}> = ({ label }) => (
  <div className="flex-1 flex flex-col items-center justify-center px-2 mt-8">
    <div className="h-0.5 w-full bg-slate-700 relative">
      <div className="absolute -right-1 -top-1.5 text-slate-700">
        <ArrowRight size={16} />
      </div>
    </div>
    <span className="text-[10px] text-slate-500 font-mono mt-2 uppercase">{label}</span>
  </div>
);

const FlowStep: React.FC<{text: string}> = ({ text }) => (
  <div className="flex items-center gap-3">
    <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
    <span className="text-slate-400 text-sm">{text}</span>
  </div>
);

const TechBadge: React.FC<{label: string}> = ({ label }) => (
  <div className="border border-slate-800 rounded-lg p-3 text-center text-slate-500 font-mono text-xs uppercase tracking-widest">
    {label}
  </div>
);
