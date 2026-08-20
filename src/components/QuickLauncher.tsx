import React from 'react';
import { Pin, Sparkles, ArrowRight, Zap, ExternalLink } from 'lucide-react';
import { ReportItem } from '../types';
import { getReportIcon } from './CategoryCard';
import { resolveReportUrl } from '../utils/serverConfig';

interface QuickLauncherProps {
  favoriteReports: ReportItem[];
  popularReports: ReportItem[];
  onSelectReport: (report: ReportItem, action?: 'live' | 'preview') => void;
  serverUrl?: string;
  launchMode?: 'direct' | 'tab' | 'preview';
  customRoutes?: Record<string, string>;
}

export function QuickLauncher({
  favoriteReports,
  popularReports,
  onSelectReport,
  serverUrl,
  launchMode = 'direct',
  customRoutes = {},
}: QuickLauncherProps) {
  const displayItems = favoriteReports.length > 0 ? favoriteReports : popularReports.slice(0, 4);
  const isCustomFavorites = favoriteReports.length > 0;

  return (
    <div className="mb-4 p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 uppercase tracking-wide">
          {isCustomFavorites ? (
            <>
              <Pin className="w-3.5 h-3.5 text-amber-500 fill-current" />
              <span>Pinned Executive Shortcuts</span>
            </>
          ) : (
            <>
              <Zap className="w-3.5 h-3.5 text-blue-600" />
              <span>Executive Quick Launch</span>
            </>
          )}
        </div>
        <span className="text-[11px] text-slate-500 font-medium">
          {isCustomFavorites ? `${favoriteReports.length} Pinned` : 'High Traffic Modules (Direct Live Launch)'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {displayItems.map((item) => {
          const reportRoute = customRoutes[item.id] || item.url;
          const fullLiveUrl = resolveReportUrl(reportRoute, serverUrl);

          return (
            <div
              key={item.id}
              onClick={() => onSelectReport(item, launchMode === 'preview' ? 'preview' : 'live')}
              className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50/70 border border-slate-100 hover:border-blue-200 cursor-pointer transition-all duration-150 flex items-center justify-between group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-1.5 rounded-md bg-blue-100/60 text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                  {getReportIcon(item.iconName)}
                </div>
                <div className="min-w-0">
                  <a
                    href={fullLiveUrl}
                    target={launchMode === 'tab' ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (launchMode === 'preview') {
                        e.preventDefault();
                        onSelectReport(item, 'preview');
                      } else if (launchMode === 'tab') {
                        e.preventDefault();
                        window.open(fullLiveUrl, '_blank');
                      }
                    }}
                    className="text-xs font-semibold text-slate-900 group-hover:text-blue-700 truncate block"
                  >
                    {item.name}
                  </a>
                  <span className="text-[10px] text-slate-500 truncate block mt-0.5">
                    {item.category}
                  </span>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0 ml-1" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

