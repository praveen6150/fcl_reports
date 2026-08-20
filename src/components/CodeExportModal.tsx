import React, { useState } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Code2, 
  FileCode, 
  Sparkles, 
  Download,
  Terminal,
  Server,
  Layers
} from 'lucide-react';
import { MODERN_MENU_HTML_TEMPLATE, FLASK_MAIN_PY_CODE } from '../data/portalData';

interface CodeExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CodeExportModal({ isOpen, onClose }: CodeExportModalProps) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'menu.html' | 'main.py'>('menu.html');
  const [copied, setCopied] = useState(false);

  const activeCode = activeTab === 'menu.html' ? MODERN_MENU_HTML_TEMPLATE : FLASK_MAIN_PY_CODE;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([activeCode], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = activeTab;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden text-slate-200">
        {/* Header */}
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm md:text-base font-bold text-white flex items-center gap-2">
                Production Code Exporter for Flask &amp; Jinja2
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Drop-in replacement files for <code className="font-mono text-emerald-400">templates/menu.html</code> and <code className="font-mono text-blue-400">main.py</code>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab & Action Bar */}
        <div className="px-5 py-2.5 bg-slate-950/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('menu.html')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold font-mono transition-all ${
                activeTab === 'menu.html'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>templates/menu.html</span>
            </button>
            <button
              onClick={() => setActiveTab('main.py')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold font-mono transition-all ${
                activeTab === 'main.py'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>main.py</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all active:scale-95"
            >
              <Download className="w-3.5 h-3.5 text-slate-400" />
              <span>Download {activeTab}</span>
            </button>

            <button
              onClick={handleCopy}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-semibold transition-all active:scale-95 ${
                copied
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code View Area */}
        <div className="p-4 bg-slate-950 overflow-y-auto flex-1 font-mono text-xs text-slate-300 leading-relaxed select-all">
          <pre className="p-3 bg-slate-900/90 rounded-lg border border-slate-800/80 overflow-x-auto whitespace-pre">
            <code>{activeCode}</code>
          </pre>
        </div>

        {/* Instructions Footer */}
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            <span>Zero extra dependencies required • Compatible with standard Flask 2.x/3.x &amp; Jinja2</span>
          </div>

          <span className="font-mono text-slate-500">18.5" Screen High-DPI Optimized</span>
        </div>
      </div>
    </div>
  );
}
