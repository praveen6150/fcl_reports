import React from 'react';
import { 
  Layers, 
  LineChart, 
  Calendar, 
  Users, 
  Boxes, 
  UserCheck, 
  PieChart, 
  RotateCcw, 
  ClockAlert, 
  Network, 
  ClipboardList, 
  FileCheck, 
  Warehouse, 
  Globe, 
  FileClock, 
  BadgeCheck, 
  FlaskConical, 
  SlidersHorizontal, 
  Cylinder, 
  History, 
  Calculator, 
  Printer, 
  CreditCard, 
  Contact2, 
  ArrowUpRight,
  Pin,
  Sparkles,
  Info,
  Eye
} from 'lucide-react';
import { CategoryGroup, ReportItem } from '../types';
import { resolveReportUrl } from '../utils/serverConfig';

interface CategoryCardProps {
  key?: React.Key;
  category: CategoryGroup;
  onSelectReport: (report: ReportItem, action?: 'live' | 'preview') => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  serverUrl?: string;
  launchMode?: 'direct' | 'tab' | 'preview';
  customRoutes?: Record<string, string>;
}

// Icon mapping helper
export function getReportIcon(iconName: string) {
  const iconMap: Record<string, React.ReactNode> = {
    Layers: <Layers className="w-3.5 h-3.5" />,
    LineChart: <LineChart className="w-3.5 h-3.5" />,
    Calendar: <Calendar className="w-3.5 h-3.5" />,
    Users: <Users className="w-3.5 h-3.5" />,
    Boxes: <Boxes className="w-3.5 h-3.5" />,
    UserCheck: <UserCheck className="w-3.5 h-3.5" />,
    PieChart: <PieChart className="w-3.5 h-3.5" />,
    RotateCcw: <RotateCcw className="w-3.5 h-3.5" />,
    ClockAlert: <ClockAlert className="w-3.5 h-3.5" />,
    Network: <Network className="w-3.5 h-3.5" />,
    ClipboardList: <ClipboardList className="w-3.5 h-3.5" />,
    FileCheck: <FileCheck className="w-3.5 h-3.5" />,
    Warehouse: <Warehouse className="w-3.5 h-3.5" />,
    Globe: <Globe className="w-3.5 h-3.5" />,
    FileClock: <FileClock className="w-3.5 h-3.5" />,
    BadgeCheck: <BadgeCheck className="w-3.5 h-3.5" />,
    FlaskConical: <FlaskConical className="w-3.5 h-3.5" />,
    SlidersHorizontal: <SlidersHorizontal className="w-3.5 h-3.5" />,
    Cylinder: <Cylinder className="w-3.5 h-3.5" />,
    History: <History className="w-3.5 h-3.5" />,
    Calculator: <Calculator className="w-3.5 h-3.5" />,
    Printer: <Printer className="w-3.5 h-3.5" />,
    CreditCard: <CreditCard className="w-3.5 h-3.5" />,
    Contact2: <Contact2 className="w-3.5 h-3.5" />,
  };
  return iconMap[iconName] || <Layers className="w-3.5 h-3.5" />;
}

export function CategoryCard({
  category,
  onSelectReport,
  favorites,
  onToggleFavorite,
  serverUrl,
  launchMode = 'direct',
  customRoutes = {},
}: CategoryCardProps) {
  const liveCount = category.reports.filter((r) => r.status === 'live').length;
  const totalCount = category.reports.length;

  return (
    <div className="flex flex-col rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group">
      {/* Category Header */}
      <div className="px-4 py-3 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="w-2 h-4 rounded-full"
            style={{ backgroundColor: category.accentColor }}
          />
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
            {category.name}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono font-medium text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200">
            <span className="text-emerald-600 font-bold">{liveCount}</span>/{totalCount} Live
          </span>
        </div>
      </div>

      {/* Report List */}
      <div className="divide-y divide-slate-100 flex-1">
        {category.reports.map((report) => {
          const isLive = report.status === 'live';
          const isFav = favorites.includes(report.id);
          const reportRoute = customRoutes[report.id] || report.url;
          const fullLiveUrl = resolveReportUrl(reportRoute, serverUrl);

          return (
            <div
              key={report.id}
              onClick={() => {
                if (isLive) {
                  onSelectReport(report, launchMode === 'preview' ? 'preview' : 'live');
                }
              }}
              className={`px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                isLive
                  ? 'cursor-pointer hover:bg-blue-50/40 text-slate-800 group/item'
                  : 'opacity-50 cursor-not-allowed text-slate-400 bg-slate-50/30'
              }`}
            >
              {/* Left Column: Icon + Report Title + Description */}
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div
                  className={`p-2 rounded-lg transition-colors ${
                    isLive
                      ? 'bg-blue-50 text-blue-600 group-hover/item:bg-blue-600 group-hover/item:text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {getReportIcon(report.iconName)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    {isLive ? (
                      <a
                        href={fullLiveUrl}
                        target={launchMode === 'tab' ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (launchMode === 'preview') {
                            e.preventDefault();
                            onSelectReport(report, 'preview');
                          } else if (launchMode === 'tab') {
                            e.preventDefault();
                            window.open(fullLiveUrl, '_blank');
                          }
                        }}
                        className="text-[13px] font-semibold text-slate-900 hover:text-blue-600 truncate leading-snug hover:underline"
                      >
                        {report.name}
                      </a>
                    ) : (
                      <span className="text-[13px] font-semibold text-slate-600 truncate leading-snug">
                        {report.name}
                      </span>
                    )}

                    {report.isPopular && (
                      <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                        POPULAR
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 truncate leading-tight mt-0.5">
                    {report.description}
                  </p>
                </div>
              </div>

              {/* Right Column: Status Badge & Direct Actions */}
              <div className="flex items-center gap-1.5 shrink-0">
                {isLive ? (
                  <>
                    {/* Preview / Demo Icon Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectReport(report, 'preview');
                      }}
                      title="View offline demo preview with dummy data"
                      className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors hidden group-hover/item:inline-flex"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    {/* Pin Favorite */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(report.id);
                      }}
                      className={`p-1.5 rounded-md transition-colors ${
                        isFav
                          ? 'text-amber-500 bg-amber-50'
                          : 'text-slate-300 hover:text-slate-600 hover:bg-slate-100'
                      }`}
                      title={isFav ? 'Remove from favorites' : 'Pin to favorites'}
                    >
                      <Pin className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                    </button>

                    {/* Direct Live Launch Button */}
                    <a
                      href={fullLiveUrl}
                      target={launchMode === 'tab' ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (launchMode === 'preview') {
                          e.preventDefault();
                          onSelectReport(report, 'preview');
                        }
                      }}
                      className="px-2.5 py-1 rounded-full text-[10.5px] font-bold font-mono tracking-wide bg-emerald-100 hover:bg-emerald-600 text-emerald-800 hover:text-white transition-all flex items-center gap-1 group/btn shadow-xs"
                      title={`Open live Oracle report at ${fullLiveUrl}`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 group-hover/btn:bg-white animate-pulse"></span>
                      <span>OPEN LIVE</span>
                      <ArrowUpRight className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  </>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono tracking-wide bg-slate-100 text-slate-500">
                    SOON
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

