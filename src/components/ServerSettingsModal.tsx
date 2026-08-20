import React, { useState } from 'react';
import { 
  X, 
  Server, 
  Check, 
  Globe, 
  ExternalLink, 
  Sliders, 
  Info,
  Radio,
  Zap,
  Play
} from 'lucide-react';
import { 
  getStoredServerUrl, 
  setStoredServerUrl, 
  getStoredLaunchMode, 
  setStoredLaunchMode 
} from '../utils/serverConfig';

interface ServerSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  serverUrl: string;
  setServerUrl: (url: string) => void;
  launchMode: 'direct' | 'tab' | 'preview';
  setLaunchMode: (mode: 'direct' | 'tab' | 'preview') => void;
}

export function ServerSettingsModal({
  isOpen,
  onClose,
  serverUrl,
  setServerUrl,
  launchMode,
  setLaunchMode,
}: ServerSettingsModalProps) {
  if (!isOpen) return null;

  const [inputUrl, setInputUrl] = useState(serverUrl);
  const [selectedMode, setSelectedMode] = useState<'direct' | 'tab' | 'preview'>(launchMode);

  const presets = [
    { label: 'Auto / Current Host (Relative /)', url: '', desc: 'Recommended when running directly on Flask server' },
    { label: 'Oracle Flask Server (Port 8080)', url: 'http://192.168.100.202:8080', desc: 'Standard Falcon Oracle 11g backend' },
    { label: 'Internal Server (Port 8081)', url: 'http://192.168.100.202:8081', desc: 'Port 8081 instance' },
  ];

  const handleSave = () => {
    setStoredServerUrl(inputUrl);
    setStoredLaunchMode(selectedMode);
    setServerUrl(inputUrl);
    setLaunchMode(selectedMode);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-slate-900">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0F172A] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Server className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight">
                Live Oracle Server &amp; Navigation Settings
              </h3>
              <p className="text-[11px] text-slate-400">
                Configure how reports connect to Falcon Chemicals ERP backend
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 text-xs">
          {/* Default Click Action */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
              Default Click Action for Live Reports
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedMode('direct')}
                className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
                  selectedMode === 'direct'
                    ? 'border-blue-600 bg-blue-50/70 text-slate-900 ring-2 ring-blue-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                <div className={`mt-0.5 p-1.5 rounded-md ${selectedMode === 'direct' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  <Zap className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs">Direct Server Navigation (Recommended for ERP)</span>
                    {selectedMode === 'direct' && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-600 text-white">Active</span>}
                  </div>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Clicking any live report opens the real live Oracle report URL directly in this tab.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedMode('tab')}
                className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
                  selectedMode === 'tab'
                    ? 'border-blue-600 bg-blue-50/70 text-slate-900 ring-2 ring-blue-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                <div className={`mt-0.5 p-1.5 rounded-md ${selectedMode === 'tab' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs">Open in New Tab</span>
                    {selectedMode === 'tab' && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-600 text-white">Active</span>}
                  </div>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Opens the real Oracle report in a fresh browser tab while keeping the portal menu open.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedMode('preview')}
                className={`p-3 rounded-xl border text-left transition-all flex items-start gap-3 ${
                  selectedMode === 'preview'
                    ? 'border-blue-600 bg-blue-50/70 text-slate-900 ring-2 ring-blue-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                }`}
              >
                <div className={`mt-0.5 p-1.5 rounded-md ${selectedMode === 'preview' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  <Play className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs">Interactive Demo Preview (Simulated Data)</span>
                    {selectedMode === 'preview' && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-600 text-white">Active</span>}
                  </div>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    Opens the built-in modal simulation with dummy figures for training or testing without hitting Oracle DB.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Backend Server Host URL */}
          <div className="pt-2 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
              Oracle Backend Server URL
            </label>
            <div className="space-y-2">
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="e.g., http://192.168.100.202:8080 (Leave empty for relative paths)"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              />

              <div className="flex flex-wrap gap-1.5">
                {presets.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setInputUrl(p.url)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors ${
                      inputUrl === p.url
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2.5 text-amber-800">
            <Info className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
            <div className="text-[11px] leading-relaxed">
              <strong>Tip for Production:</strong> When deployed on your Flask server, leave the URL blank (Auto/Relative) or set to <code className="font-mono bg-amber-100 px-1 rounded text-amber-900">http://192.168.100.202:8080</code>.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-sm hover:shadow transition-all"
          >
            Apply &amp; Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
