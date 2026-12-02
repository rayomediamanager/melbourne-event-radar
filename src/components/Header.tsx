import React, { useState } from 'react';
import {
  Radio, Calendar, PlusCircle, Sun, Moon, ArrowUpRight,
  Sparkles, MapPin, ArrowRight, Share2, Check
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { MelbourneEvent } from '../types';

interface HeaderProps {
  onSuggestClick: () => void;
  eventCount: number;
  activeMonthLabel?: string;
  featuredEvent?: MelbourneEvent;
  onViewFeatured?: (event: MelbourneEvent) => void;
  onShareFeatured?: (event: MelbourneEvent) => void;
}

const NAV_LINKS = [
  { label: 'ARTICLES', href: 'https://rayomedia.com.au/melbourne-corporate-event-guide/' },
  { label: 'ABOUT', href: 'https://rayomedia.com.au/melbourne-event-radar/' },
  { label: 'MEDIA COVERAGE', href: 'https://rayomedia.com.au/hybrid-event-coverage/' },
];

export const Header: React.FC<HeaderProps> = ({
  onSuggestClick,
  eventCount,
  activeMonthLabel,
  featuredEvent,
  onViewFeatured,
  onShareFeatured,
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [justCopied, setJustCopied] = useState(false);

  const handleShareFeatured = () => {
    if (!featuredEvent || !onShareFeatured) return;
    onShareFeatured(featuredEvent);
    setJustCopied(true);
    setTimeout(() => setJustCopied(false), 1800);
  };

  return (
    <header className={`border-b transition-colors duration-200 ${
      isDark 
        ? 'border-white/[0.07] bg-[#1a1a1e] text-white' 
        : 'border-zinc-300/90 bg-[#e2e2e8] text-zinc-900'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Minimal Navigation Bar */}
        <nav
          aria-label="Primary Navigation"
          className={`border-b transition-colors duration-200 ${
            isDark ? 'border-white/[0.06]' : 'border-zinc-300/75'
          }`}
        >
          <div className="flex items-center justify-between gap-3 py-2.5">
            {/* Left: Curated by RAYO Media pill badge */}
            <a
              href="https://rayomedia.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide border transition-all shrink-0 ${
                isDark
                  ? 'bg-white/[0.04] hover:bg-white/[0.09] border-white/[0.1] hover:border-amber-400/40 text-zinc-300 hover:text-white'
                  : 'bg-white/75 hover:bg-white border-zinc-300 hover:border-amber-600/40 text-zinc-700 hover:text-zinc-950 shadow-2xs'
              }`}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
              </span>
              <span>Curated by RAYO Media</span>
              <ArrowUpRight className={`w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                isDark ? 'text-zinc-400 group-hover:text-amber-400' : 'text-zinc-500 group-hover:text-amber-700'
              }`} />
            </a>

            {/* Right: Navigation Links (Desktop) + Theme Toggle + Suggest Event */}
            <div className="flex items-center gap-2 sm:gap-3.5">
              {/* Desktop Nav Links */}
              <div className="hidden md:flex items-center gap-5 mr-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-[11px] font-semibold tracking-wider uppercase transition-colors whitespace-nowrap ${
                      isDark
                        ? 'text-zinc-400 hover:text-amber-300'
                        : 'text-zinc-600 hover:text-amber-800'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <span className={`hidden md:inline ${isDark ? 'text-zinc-700' : 'text-zinc-300'}`}>|</span>

              {/* Day / Night Mode Toggle Button */}
              <button
                id="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer shrink-0 ${
                  isDark 
                    ? 'bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 hover:text-white border border-white/[0.08]' 
                    : 'bg-zinc-200 hover:bg-zinc-300 text-zinc-800 border border-zinc-300 shadow-xs'
                }`}
              >
                {isDark ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-[11px]">Day Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-zinc-700" />
                    <span className="text-[11px]">Night Mode</span>
                  </>
                )}
              </button>

              <span className={`${isDark ? 'text-zinc-700' : 'text-zinc-300'}`}>|</span>

              {/* Suggest an Event Button */}
              <button
                id="header-suggest-event-btn"
                onClick={onSuggestClick}
                className={`flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer group shrink-0 ${
                  isDark ? 'text-amber-400 hover:text-amber-300' : 'text-amber-800 hover:text-amber-900'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform duration-200" />
                <span className="text-[11px] whitespace-nowrap">Suggest Event</span>
              </button>
            </div>
          </div>

          {/* Mobile Nav Links Row (cleanly separated on small screens to avoid crowding) */}
          <div className={`flex md:hidden items-center justify-center gap-5 py-2 border-t text-[11px] font-semibold tracking-wider uppercase ${
            isDark ? 'border-white/[0.04]' : 'border-zinc-300/60'
          }`}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors whitespace-nowrap ${
                  isDark
                    ? 'text-zinc-400 hover:text-amber-300'
                    : 'text-zinc-600 hover:text-amber-800'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Main Hero Branding & Featured Event Spotlight */}
        <div className="py-5 sm:py-7 grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-5 lg:gap-8">
          {/* Left Side: Eyebrow, Heading, Subtitle & Active Schedule Status Block */}
          <div className="lg:col-span-7 space-y-2.5 min-w-0">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-bold tracking-wider uppercase ${
              isDark 
                ? 'bg-amber-400/10 border-amber-400/25 text-amber-300' 
                : 'bg-amber-500/15 border-amber-500/35 text-amber-900'
            }`}>
              <Radio className={`w-3.5 h-3.5 animate-pulse ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
              <span>MELBOURNE BUSINESS &amp; INDUSTRY CALENDAR</span>
            </div>
            
            <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-montserrat ${
              isDark ? 'text-white' : 'text-zinc-950'
            }`}>
              Melbourne Event Radar
            </h1>
            
            <p className={`text-sm sm:text-base max-w-2xl leading-relaxed ${
              isDark ? 'text-zinc-400' : 'text-zinc-600 font-normal'
            }`}>
              Discover upcoming conferences, expos, networking and professional events in Melbourne.
            </p>

            {/* Active Schedule Status Block */}
            <div className={`pt-2.5 mt-1 border-t flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${
              isDark ? 'border-white/[0.06] text-zinc-400' : 'border-zinc-300/80 text-zinc-600'
            }`}>
              <span className={`inline-flex items-center gap-1.5 font-bold tracking-wider uppercase text-[11px] ${
                isDark ? 'text-zinc-200' : 'text-zinc-900'
              }`}>
                <Calendar className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                <span>{activeMonthLabel ? activeMonthLabel.toUpperCase() : 'PROFESSIONAL RADAR'}</span>
              </span>
              <span className={isDark ? 'text-zinc-600' : 'text-zinc-400'}>•</span>
              <span className={`text-[11px] font-medium ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                Melbourne, VIC • {eventCount} verified events listed
              </span>
              <span className={`hidden sm:inline ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}>•</span>
              <span className={`text-[11px] w-full sm:w-auto ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
                Verified from official Melbourne convention &amp; venue sources
              </span>
            </div>
          </div>

          {/* Right Side (Stacks cleanly below status line on mobile): Compact Featured Event Spotlight Card */}
          {featuredEvent && (
            <div className="lg:col-span-5">
              <div
                className={`group rounded-2xl p-4 sm:p-4.5 border transition-all duration-200 ${
                  isDark
                    ? 'bg-[#1d1d22]/90 hover:bg-[#222228] border-white/[0.08] hover:border-white/[0.16] shadow-lg shadow-black/25 text-white'
                    : 'bg-[#f3f3f7] hover:bg-[#f9f9fc] border-zinc-300/90 hover:border-zinc-400 shadow-sm shadow-zinc-950/5 text-zinc-900'
                }`}
              >
                {/* Top Meta Row: Featured Pill + Event Date */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                    isDark
                      ? 'bg-amber-400/15 text-amber-300 border-amber-400/30'
                      : 'bg-amber-500/15 text-amber-900 border-amber-500/35'
                  }`}>
                    <Sparkles className="w-2.5 h-2.5 shrink-0" />
                    <span>FEATURED EVENT</span>
                  </span>

                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${
                    isDark ? 'text-amber-400' : 'text-amber-800'
                  }`}>
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{featuredEvent.dateDisplay}</span>
                  </span>
                </div>

                {/* Title */}
                <h2
                  onClick={() => onViewFeatured?.(featuredEvent)}
                  title={featuredEvent.name}
                  className={`text-sm sm:text-base font-bold font-montserrat tracking-tight leading-snug line-clamp-1 cursor-pointer transition-colors mb-1 ${
                    isDark
                      ? 'text-white group-hover:text-amber-300'
                      : 'text-zinc-950 group-hover:text-amber-800'
                  }`}
                >
                  {featuredEvent.name}
                </h2>

                {/* Venue */}
                <div className={`flex items-center gap-1.5 text-[11px] mb-1.5 ${
                  isDark ? 'text-zinc-300' : 'text-zinc-700'
                }`}>
                  <MapPin className={`w-3 h-3 shrink-0 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`} />
                  <span className="truncate font-medium">{featuredEvent.venue}</span>
                </div>

                {/* 1-Line Summary */}
                <p className={`text-xs leading-relaxed line-clamp-1 mb-3 ${
                  isDark ? 'text-zinc-400' : 'text-zinc-600'
                }`}>
                  {featuredEvent.description}
                </p>

                {/* Compact Action Buttons */}
                <div className={`flex items-center gap-2 pt-2.5 border-t ${
                  isDark ? 'border-white/[0.06]' : 'border-zinc-300/75'
                }`}>
                  <button
                    type="button"
                    onClick={() => onViewFeatured?.(featuredEvent)}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      isDark
                        ? 'bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 hover:text-amber-200 border-amber-400/25'
                        : 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-900 hover:text-amber-950 border-amber-500/35'
                    }`}
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3 shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={handleShareFeatured}
                    aria-label={`Share ${featuredEvent.name}`}
                    className={`shrink-0 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      justCopied
                        ? isDark
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : 'bg-emerald-500/15 text-emerald-800 border-emerald-500/35'
                        : isDark
                          ? 'bg-white/[0.04] hover:bg-white/[0.09] text-zinc-300 hover:text-white border-white/[0.08]'
                          : 'bg-zinc-200/90 hover:bg-zinc-300 text-zinc-800 hover:text-zinc-950 border-zinc-300/90'
                    }`}
                  >
                    {justCopied ? (
                      <>
                        <Check className="w-3 h-3 shrink-0" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3 h-3 shrink-0" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
