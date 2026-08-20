import React from 'react';
import { FalconLogo } from './FalconLogo';
import { 
  Server, 
  Search, 
  Code2, 
  Monitor, 
  Moon, 
  Sun, 
  Sparkles,
  ShieldCheck,
  ExternalLink,
  Activity,
  FileSpreadsheet
} from 'lucide-react';
import { ThemeMode, ScreenFitMode } from '../types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  screenFit: ScreenFitMode;
  setScreenFit: (f: ScreenFitMode) => void;
  onOpenCodeExport: () => void;
  onOpenServerSettings: () => void;
  serverUrl: string;
  launchMode: 'direct' | 'tab' | 'preview';
  liveCount: number;
  totalCount: number;
}

export function Header({
  searchQuery,
  setSearchQuery,
  theme,
  setTheme,
  screenFit,
  setScreenFit,
  onOpenCodeExport,
  onOpenServerSettings,
  serverUrl,
  launchMode,
  liveCount,
  totalCount,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0F172A] border-b border-slate-800 shadow-md">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand identity with Portal v2.0 badge */}
        <div className="flex items-center gap-3.5">
          <FalconLogo />
          <div className="hidden lg:block h-6 w-px bg-slate-800" />
          <div className="hidden sm:flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[11px] font-semibold tracking-tight">
              Portal v2.0
            </span>
            <span className="text-[11px] text-slate-400 font-mono hidden xl:inline">
              FSRV Engine • LAN 192.168.100.202:8080
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2.5 flex-1 max-w-lg mx-auto sm:mx-0">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reports by name, code or keyword (Ctrl+K)..."
              className="w-full pl-9 pr-12 py-1.5 bg-slate-900/90 hover:bg-slate-900 border border-slate-700/80 focus:border-blue-500 focus:bg-slate-950 rounded-lg text-xs text-slate-100 placeholder:text-slate-500 outline-none transition-all shadow-inner focus:ring-2 focus:ring-blue-500/20"
            />
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded font-mono"
              >
                Clear
              </button>
            ) : (
              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 font-mono border border-slate-800 bg-slate-950 px-1.5 py-0.5 rounded pointer-events-none">
                ⌘K
              </span>
            )}
          </div>
        </div>

        {/* Action Controls & Sync Status */}
        <div className="flex items-center gap-3">
          {/* Last Sync Indicator from Design */}
          <div className="hidden md:flex flex-col text-right">
            <p className="text-[9.5px] uppercase font-bold text-slate-400 tracking-wider">
              Last Sync
            </p>
            <p className="text-[11px] font-medium text-slate-300">
              Today, 14:45:02
            </p>
          </div>

          <div className="h-6 w-px bg-slate-800 hidden md:block" />

          {/* Server Connection Status & Config Button */}
          <button
            type="button"
            onClick={onOpenServerSettings}
            title="Configure Falcon Oracle 11g / Flask Server Connection and Launch Mode"
            className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 hover:border-blue-500 text-[11px] font-mono text-slate-300 transition-all cursor-pointer group"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <Server className="w-3 h-3 text-slate-400 group-hover:text-blue-400" />
            <span className="text-slate-400 font-sans hidden lg:inline">Oracle:</span>
            <span className="text-emerald-400 font-bold">
              {launchMode === 'preview' ? 'PREVIEW' : 'LIVE'}
            </span>
          </button>

          {/* 18.5" Fit Toggle */}
          <button
            onClick={() => {
              setScreenFit(
                screenFit === '18.5-standard' ? 'fluid-wide' : '18.5-standard'
              );
            }}
            title="Toggle 18.5-inch Monitor Optimized Layout (1366x768 frame)"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              screenFit === '18.5-standard'
                ? 'bg-blue-600/20 text-blue-400 border-blue-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden md:inline">18.5" Fit</span>
          </button>

          {/* Export Code / Master Report Button */}
          <button
            onClick={onOpenCodeExport}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-sm hover:shadow transition-all active:scale-95"
            title="View & Export modernized templates/menu.html and main.py"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Flask Code / Templates</span>
          </button>
        </div>
      </div>
    </header>
  );
}
