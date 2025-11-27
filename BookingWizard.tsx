import React, { useState } from 'react';
import { Loader2, Calendar, CheckCircle, CreditCard, Music, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { EventType, EventDetails, ClientInfo, AIPackageRecommendation } from '../types';
import { getPackageRecommendation } from '../services/geminiService';

const STEPS = ['Details', 'Recommendation', 'Payment', 'Confirmation'];

export const BookingWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  
  const [clientInfo, setClientInfo] = useState<ClientInfo>({
    name: '',
    email: '',
    phone: ''
  });

  const [eventDetails, setEventDetails] = useState<EventDetails>({
    date: '',
    eventType: EventType.WEDDING,
    guestCount: 100,
    venue: '',
    vibeDescription: '',
    budget: 2000
  });

  const [recommendation, setRecommendation] = useState<AIPackageRecommendation | null>(null);

  const handleGetRecommendation = async () => {
    setIsLoading(true);
    try {
      const result = await getPackageRecommendation(eventDetails);
      setRecommendation(result);
      setCurrentStep(1);
    } catch (e) {
      alert("Something went wrong getting the recommendation.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookingSubmit = async () => {
    setIsLoading(true);
    // Simulate API call delay for booking creation and calendar sync
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep(3);
    }, 2000);
  };

  // --- Step Components ---

  const renderDetailsStep = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
          <input 
            type="text" 
            className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none transition-all placeholder:text-slate-600"
            value={clientInfo.name}
            onChange={e => setClientInfo({...clientInfo, name: e.target.value})}
            placeholder="Jane Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
          <input 
            type="email" 
            className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none transition-all placeholder:text-slate-600"
            value={clientInfo.email}
            onChange={e => setClientInfo({...clientInfo, email: e.target.value})}
            placeholder="jane@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Event Date</label>
          <input 
            type="date" 
            className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none transition-all [color-scheme:dark]"
            value={eventDetails.date}
            onChange={e => setEventDetails({...eventDetails, date: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Event Type</label>
          <select 
            className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none transition-all"
            value={eventDetails.eventType}
            onChange={e => setEventDetails({...eventDetails, eventType: e.target.value as EventType})}
          >
            {Object.values(EventType).map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Describe the Vibe & Music</label>
        <textarea 
          className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:outline-none transition-all h-24 placeholder:text-slate-600"
          placeholder="E.g., High energy dance party, 90s hip hop, elegant jazz dinner..."
          value={eventDetails.vibeDescription}
          onChange={e => setEventDetails({...eventDetails, vibeDescription: e.target.value})}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
           <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-slate-300">Estimated Guest Count</label>
            <span className="text-purple-400 font-bold">{eventDetails.guestCount}</span>
           </div>
           <input 
            type="range" min="10" max="1000" step="10"
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
            value={eventDetails.guestCount}
            onChange={e => setEventDetails({...eventDetails, guestCount: parseInt(e.target.value)})}
           />
        </div>
        <div>
           <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-slate-300">Budget Target</label>
            <span className="text-green-400 font-bold">${eventDetails.budget}</span>
           </div>
           <input 
            type="range" min="500" max="10000" step="100"
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-500"
            value={eventDetails.budget}
            onChange={e => setEventDetails({...eventDetails, budget: parseInt(e.target.value)})}
           />
        </div>
      </div>

      <div className="pt-6 flex justify-end">
        <button 
          onClick={handleGetRecommendation}
          disabled={!clientInfo.name || !eventDetails.date || isLoading}
          className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-purple-500/30"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
          Get AI Recommendation
        </button>
      </div>
    </div>
  );

  const renderRecommendationStep = () => (
    <div className="space-y-6 animate-fade-in">
      {recommendation && (
        <div className="bg-slate-900 border border-purple-500/30 rounded-xl p-6 shadow-2xl relative overflow-hidden">
          {/* Glow effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -z-0 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="absolute top-0 right-0 bg-purple-600 text-white px-4 py-1 rounded-bl-lg rounded-tr-lg text-sm font-bold shadow-lg">
              AI MATCH
            </div>
            <h2 className="text-3xl font-black text-white mb-1 tracking-tight">{recommendation.packageName}</h2>
            <p className="text-2xl font-bold text-green-400 mb-4">${recommendation.priceEstimate.toLocaleString()}</p>
            
            <p className="text-slate-300 mb-8 italic border-l-2 border-purple-500 pl-4">"{recommendation.reasoning}"</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-white mb-3 flex items-center gap-2 uppercase text-sm tracking-wider">
                  <CheckCircle size={16} className="text-green-500" /> Included Services
                </h3>
                <ul className="space-y-2 text-slate-300 text-sm">
                  {recommendation.includedServices.map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                       <span className="mt-1.5 w-1 h-1 bg-slate-500 rounded-full"></span> 
                       {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-white mb-3 flex items-center gap-2 uppercase text-sm tracking-wider">
                  <UserIconGroup /> Staff
                </h3>
                <div className="flex flex-wrap gap-2">
                  {recommendation.staffRequired.map((role, i) => (
                    <span key={i} className="bg-slate-800 border border-slate-700 text-purple-300 text-xs px-3 py-1.5 rounded-full font-medium">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-slate-800">
              <button onClick={() => setCurrentStep(0)} className="text-slate-400 hover:text-white font-medium transition-colors">
                Back to Details
              </button>
              <button 
                onClick={() => setCurrentStep(2)}
                className="bg-white text-slate-900 hover:bg-slate-200 px-8 py-3 rounded-lg font-bold flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              >
                Proceed to Booking <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderPaymentStep = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-6">
        <h3 className="font-bold text-white text-lg mb-4">Order Summary</h3>
        <div className="flex justify-between mb-2 text-slate-300">
          <span>{recommendation?.packageName}</span>
          <span className="font-bold text-white">${recommendation?.priceEstimate.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm text-slate-500 mb-4">
          <span>Date</span>
          <span>{eventDetails.date}</span>
        </div>
        <hr className="my-3 border-slate-800" />
        <div className="flex justify-between text-lg font-bold">
          <span className="text-white">Total Due Today (20% Deposit)</span>
          <span className="text-purple-400 text-glow">${((recommendation?.priceEstimate || 0) * 0.2).toLocaleString()}</span>
        </div>
      </div>

      {/* Mock Stripe Element */}
      <div className="border border-slate-700 p-6 rounded-xl bg-slate-900/50">
        <div className="flex items-center gap-3 mb-6">
            <CreditCard className="text-slate-400" />
            <span className="font-medium text-slate-200">Credit Card Information</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Card Number" className="col-span-2 p-3 border border-slate-700 rounded bg-slate-950 text-white placeholder:text-slate-600 focus:border-purple-500 outline-none" disabled />
            <input type="text" placeholder="MM / YY" className="p-3 border border-slate-700 rounded bg-slate-950 text-white placeholder:text-slate-600 focus:border-purple-500 outline-none" disabled />
            <input type="text" placeholder="CVC" className="p-3 border border-slate-700 rounded bg-slate-950 text-white placeholder:text-slate-600 focus:border-purple-500 outline-none" disabled />
        </div>
        <p className="text-xs text-slate-500 mt-4 flex items-center gap-1">
            <span className="bg-green-900/30 text-green-400 border border-green-900 text-[10px] px-1.5 py-0.5 rounded">SECURE</span>
            Powered by Stripe (Mock Mode)
        </p>
      </div>

      <div className="flex justify-between pt-4">
        <button onClick={() => setCurrentStep(1)} className="text-slate-400 hover:text-white font-medium transition-colors">
          Back
        </button>
        <button 
          onClick={handleBookingSubmit}
          className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-green-500/20"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : 'Pay Deposit & Confirm'}
        </button>
      </div>
    </div>
  );

  const renderConfirmationStep = () => (
    <div className="text-center space-y-6 py-10 animate-fade-in">
      <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
        <CheckCircle className="text-green-500 w-12 h-12" />
      </div>
      <h2 className="text-4xl font-black text-white">Booking Confirmed!</h2>
      <p className="text-slate-400 max-w-md mx-auto leading-relaxed">
        Thank you, <span className="text-white font-semibold">{clientInfo.name}</span>. We have sent a confirmation email to {clientInfo.email}. 
        Your DJ for <span className="text-purple-400">{eventDetails.date}</span> has been reserved.
      </p>
      <div className="bg-slate-900 p-6 rounded-xl max-w-md mx-auto mt-8 border border-slate-800">
        <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Next Steps</h4>
        <ul className="text-left text-sm space-y-4 text-slate-300">
          <li className="flex gap-3 items-center">
            <div className="p-2 bg-slate-800 rounded-full"><Calendar size={14} className="text-purple-400" /></div> 
            You will receive a calendar invite shortly.
          </li>
          <li className="flex gap-3 items-center">
             <div className="p-2 bg-slate-800 rounded-full"><Music size={14} className="text-cyan-400" /></div>
             Our team will contact you 30 days prior for playlist curation.
          </li>
        </ul>
      </div>
      <button 
        onClick={() => window.location.reload()}
        className="mt-8 text-purple-400 font-bold hover:text-purple-300 transition-colors uppercase tracking-wider text-sm"
      >
        Book Another Event
      </button>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto bg-slate-950/50 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-800 overflow-hidden">
      {/* Progress Bar */}
      <div className="bg-slate-900 border-b border-slate-800 p-6">
        <div className="flex justify-between items-center max-w-2xl mx-auto relative">
          {STEPS.map((step, index) => (
            <div key={step} className="flex flex-col items-center z-10">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                index <= currentStep 
                  ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)] scale-110' 
                  : 'bg-slate-800 text-slate-500 border border-slate-700'
              }`}>
                {index + 1}
              </div>
              <span className={`text-xs mt-2 font-semibold uppercase tracking-wider ${index <= currentStep ? 'text-purple-400' : 'text-slate-600'}`}>{step}</span>
            </div>
          ))}
          {/* Connector Line */}
          <div className="absolute top-[1.25rem] left-0 w-full h-0.5 bg-slate-800 -z-0">
             <div 
                className="h-full bg-purple-600 transition-all duration-500 ease-out" 
                style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
             ></div>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-10">
        {currentStep === 0 && renderDetailsStep()}
        {currentStep === 1 && renderRecommendationStep()}
        {currentStep === 2 && renderPaymentStep()}
        {currentStep === 3 && renderConfirmationStep()}
      </div>
    </div>
  );
};

const UserIconGroup = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);