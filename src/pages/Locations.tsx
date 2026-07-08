/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, Phone, Mail, Compass, ExternalLink, Calendar, CheckCircle2, Store, Building } from 'lucide-react';
import { Text3D } from '../components/Text3D';
import { ScrollPop } from '../components/ScrollPop';

interface LocationData {
  id: 'dha' | 'packages';
  name: string;
  badge: string;
  address: string;
  landmark: string;
  phone: string;
  email: string;
  hours: string;
  scheduleNote: string;
  googleMapsUrl: string;
  mapLabel: string;
  mapSubLabel: string;
  mapStreetLabel: string;
}

const LOCATIONS_DATA: LocationData[] = [
  {
    id: 'dha',
    name: 'DHA LAHORE FLAGSHIP',
    badge: 'DINE-IN & TAKEAWAY STORE',
    address: 'Civic Commercial Area, DHA, Lahore, Pakistan.',
    landmark: '📍 Right across the commercial mosque strip',
    phone: '+92 333 4264333',
    email: 'order@fivefries.pk',
    hours: '12:00 PM – 2:00 AM',
    scheduleNote: 'Monday – Sunday (Late Midnight)',
    googleMapsUrl: 'https://maps.google.com/?q=Five+Fries+DHA+Lahore',
    mapLabel: 'DHA Lahore Store',
    mapSubLabel: 'Civic Commercial Area',
    mapStreetLabel: 'DHA Commercial Street'
  },
  {
    id: 'packages',
    name: 'PACKAGES MALL STALL',
    badge: 'PREMIUM FOOD COURT STALL',
    address: 'First Floor Food Court, Packages Mall, Walton Road, Lahore, Pakistan.',
    landmark: '📍 Right in the primary brand food court area',
    phone: '+92 333 4264333',
    email: 'order@fivefries.pk',
    hours: '12:00 PM – 11:30 PM',
    scheduleNote: 'Friday – Sunday: open until 12:30 AM',
    googleMapsUrl: 'https://maps.google.com/?q=Packages+Mall+Food+Court+Lahore',
    mapLabel: 'Packages Mall Stall',
    mapSubLabel: 'First Floor Food Court',
    mapStreetLabel: 'Walton Road Bypass'
  }
];

export const Locations: React.FC = () => {
  const [activeLocation, setActiveLocation] = useState<'dha' | 'packages'>('dha');

  const currentLoc = LOCATIONS_DATA.find(loc => loc.id === activeLocation) || LOCATIONS_DATA[0];

  return (
    <div className="w-full min-h-screen bg-bg-primary text-text-primary py-16 px-4 relative">
      
      {/* Background glowing effects */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent-fire/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-gold/10 border border-accent-gold/20 rounded-full">
            <Compass size={12} className="text-accent-gold" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-accent-gold">
              FIVE FRIES OUTLETS
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl text-text-primary tracking-wide leading-none uppercase flex flex-col sm:flex-row items-center justify-center gap-x-3">
            <Text3D text="FIND THE" className="text-text-primary" delay={0.1} as="span" />
            <Text3D text="CRUNCH" className="text-accent-gold" delay={0.3} as="span" />
          </h1>
          <p className="text-sm text-text-muted">
            Visit our flagship street-style store in DHA or check out our premium food court stall at Packages Mall.
          </p>
        </div>

        {/* Location Selection Tabs */}
        <div className="flex justify-center gap-3 mb-12 max-w-md mx-auto">
          {LOCATIONS_DATA.map((loc) => (
            <button
              id={`tab-loc-${loc.id}`}
              key={loc.id}
              onClick={() => setActiveLocation(loc.id)}
              className={`flex-1 h-12 rounded-xl font-display text-xs sm:text-sm font-extrabold tracking-wider transition-all duration-300 border cursor-pointer flex items-center justify-center gap-2 ${
                activeLocation === loc.id
                  ? 'bg-accent-gold text-bg-primary border-accent-gold shadow-[0_4px_20px_rgba(255,199,44,0.3)]'
                  : 'bg-bg-surface text-text-muted border-white/5 hover:border-white/20 hover:text-text-primary'
              }`}
            >
              {loc.id === 'dha' ? <Store size={14} /> : <Building size={14} />}
              <span>{loc.id === 'dha' ? 'DHA LAHORE' : 'PACKAGES MALL'}</span>
            </button>
          ))}
        </div>

        {/* Info Grid & Map Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct info panels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Panel 1: Location Address */}
            <ScrollPop direction="left" delay={0}>
              <div className="glass-panel p-8 rounded-2xl border border-white/5 flex flex-col gap-4">
                <div className="h-10 w-10 rounded-xl bg-accent-gold/15 flex items-center justify-center text-accent-gold">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">{currentLoc.badge}</span>
                  <h3 className="font-display text-2xl text-text-primary mt-1 tracking-wide">{currentLoc.name}</h3>
                  <p className="text-sm text-text-muted mt-2.5 leading-relaxed">
                    {currentLoc.address}
                  </p>
                  <p className="text-xs text-accent-gold font-mono mt-2 flex items-center gap-1">
                    {currentLoc.landmark}
                  </p>
                </div>
              </div>
            </ScrollPop>

            {/* Panel 2: Operating Hours */}
            <ScrollPop direction="left" delay={0.06}>
              <div className="glass-panel p-8 rounded-2xl border border-white/5 flex flex-col gap-4">
                <div className="h-10 w-10 rounded-xl bg-accent-cool/15 flex items-center justify-center text-accent-cool">
                  <Clock size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">OPERATIONAL SCHEDULE</span>
                  <h3 className="font-display text-2xl text-text-primary mt-1 tracking-wide">TIMINGS &amp; SCHEDULING</h3>
                  <div className="flex flex-col gap-2 mt-4 text-sm text-text-muted">
                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="flex items-center gap-1.5 text-text-primary font-semibold"><Calendar size={13} className="text-accent-gold" /> Daily Hours:</span>
                      <span className="font-mono text-xs text-text-primary font-bold">{currentLoc.hours}</span>
                    </div>
                    <div className="flex justify-between items-center py-1.5">
                      <span className="flex items-center gap-1.5 text-text-primary font-semibold"><CheckCircle2 size={13} className="text-emerald-400" /> Note:</span>
                      <span className="text-xs text-emerald-400 font-semibold">{currentLoc.scheduleNote}</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollPop>

            {/* Panel 3: Direct Phone lines */}
            <ScrollPop direction="left" delay={0.12}>
              <div className="glass-panel p-8 rounded-2xl border border-white/5 flex flex-col gap-4">
                <div className="h-10 w-10 rounded-xl bg-accent-gold/15 flex items-center justify-center text-accent-gold">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">DIRECT COMMUNICATOR</span>
                  <h3 className="font-display text-2xl text-text-primary mt-1 tracking-wide">CALL OUR TEAM</h3>
                  <p className="text-sm text-text-muted mt-2 leading-relaxed">
                    Call our team directly to place a quick pre-order or request catering queries.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <a 
                      href={`tel:${currentLoc.phone.replace(/\s+/g, '')}`} 
                      className="flex items-center gap-2 text-accent-gold font-display text-xl hover:underline"
                    >
                      📞 {currentLoc.phone}
                    </a>
                    <a 
                      href={`mailto:${currentLoc.email}`} 
                      className="flex items-center gap-2 text-xs font-mono text-text-muted hover:text-white mt-1"
                    >
                      ✉️ {currentLoc.email}
                    </a>
                  </div>
                </div>
              </div>
            </ScrollPop>

          </div>

          {/* Right Column: Custom Vector Map Mockup (Beautiful & Robust) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            <ScrollPop direction="right" className="h-full flex flex-col flex-grow">
              <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden flex-grow flex flex-col relative min-h-[450px]">
              
              {/* Custom Dark-styled vector map simulation */}
              <div className="absolute inset-0 z-0 bg-[#050505] p-8 flex flex-col justify-between overflow-hidden select-none">
                
                {/* Simulated Grid Lines */}
                <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
                
                {/* Simulated Roads */}
                <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                  {/* Road 1: Main Boulevard */}
                  <line x1="-10%" y1="30%" x2="110%" y2="50%" stroke="#222222" strokeWidth="32" strokeLinecap="round" />
                  <line x1="-10%" y1="30%" x2="110%" y2="50%" stroke="#444444" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" />
                  
                  {/* Road 2: Commercial Street / Bypass */}
                  <line x1="40%" y1="-10%" x2="50%" y2="110%" stroke="#222222" strokeWidth="20" strokeLinecap="round" />
                  
                  {/* Road 3: Inner corridor */}
                  <line x1="10%" y1="75%" x2="90%" y2="25%" stroke="#111111" strokeWidth="12" strokeLinecap="round" />
                </svg>

                {/* Map Labels / Blocks */}
                <div className="absolute top-[18%] left-[10%] font-mono text-[9px] text-white/20 uppercase tracking-widest bg-bg-primary/40 px-2 py-0.5 rounded border border-white/5">
                  {currentLoc.mapStreetLabel}
                </div>
                
                <div className="absolute bottom-[22%] right-[15%] font-mono text-[9px] text-white/20 uppercase tracking-widest bg-bg-primary/40 px-2 py-0.5 rounded border border-white/5">
                  Secure Parking Area
                </div>

                <div className="absolute top-[48%] left-[55%] font-mono text-[9px] text-white/20 uppercase tracking-widest bg-bg-primary/40 px-2 py-0.5 rounded border border-white/5">
                  {currentLoc.mapSubLabel}
                </div>

                {/* Glowing Target Marquee Pin of FIVE FRIES */}
                <div className="absolute top-[38%] left-[45%] z-10 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  {/* Glowing Radar Pulse */}
                  <div className="relative flex h-8 w-8 items-center justify-center">
                    <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-gold opacity-50" />
                    <div className="relative inline-flex rounded-full h-4.5 w-4.5 bg-accent-gold shadow-[0_0_12px_#FFC72C] border-2 border-bg-primary flex items-center justify-center">
                      <span className="text-[8px] font-bold text-bg-primary">5F</span>
                    </div>
                  </div>
                  
                  {/* Mini Popover */}
                  <div className="bg-bg-surface border border-accent-gold/40 rounded px-2.5 py-1 text-[10px] font-mono text-accent-gold font-bold shadow-xl mt-1 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {currentLoc.mapLabel.toUpperCase()}
                  </div>
                </div>

                {/* Watermark Compass Grid */}
                <div className="absolute bottom-6 right-6 opacity-25">
                  <div className="h-14 w-14 rounded-full border border-dashed border-white/20 flex items-center justify-center">
                    <div className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-text-muted font-mono text-[10px] font-extrabold">
                      N
                    </div>
                  </div>
                </div>

              </div>

              {/* Map Footer Action Block */}
              <div className="p-6 bg-bg-surface border-t border-white/5 relative z-10 mt-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-left">
                  <h4 className="font-display text-xl text-text-primary tracking-wide">WANT REAL NAVIGATION?</h4>
                  <p className="text-xs text-text-muted mt-0.5">Redirect to Google Maps coordinates with one click</p>
                </div>
                
                <a
                  href={currentLoc.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto h-12 px-6 rounded-xl bg-accent-gold text-bg-primary font-display text-lg tracking-wider font-bold shadow-[0_4px_15px_rgba(255,199,44,0.2)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>GET DIREctions</span>
                  <ExternalLink size={14} />
                </a>
              </div>

            </div>
            </ScrollPop>

          </div>

        </div>

      </div>
    </div>
  );
};
