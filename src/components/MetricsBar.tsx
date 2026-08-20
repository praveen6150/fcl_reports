import React from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  Database, 
  Layers, 
  Sparkles, 
  Filter, 
  Flame, 
  Activity, 
  Users 
} from 'lucide-react';

interface MetricsBarProps {
  totalModules: number;
  liveModules: number;
  upcomingModules: number;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  statusFilter: 'all' | 'live' | 'soon';
  setStatusFilter: (s: 'all' | 'live' | 'soon') => void;
  categories: { id: string; name: string }[];
}

export function MetricsBar({
  totalModules,
  liveModules,
  upcomingModules,
  selectedCategory,
  setSelectedCategory,
  statusFilter,
  setStatusFilter,
  categories,
}: MetricsBarProps) {
  return (
    <div className="mb-4 flex flex-col gap-3">
      {/* 4 Professional Polish Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Total Modules Card */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Total Reports
            </p>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 font-mono">
            {totalModules}
          </h3>
          <div className="mt-2 flex items-center gap-1.5 text-blue-600 text-[11px] font-semibold">
            <span>6 Enterprise Divisions</span>
          </div>
        </div>

        {/* Live Active Reports Card */}
        <div 
          onClick={() => setStatusFilter(statusFilter === 'live' ? 'all' : 'live')}
          className={`p-4 rounded-xl border shadow-sm flex flex-col justify-between cursor-pointer transition-all ${
            statusFilter === 'live'
              ? 'bg-emerald-50/70 border-emerald-300 ring-2 ring-emerald-500/20'
              : 'bg-white border-slate-200 hover:border-emerald-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Live &amp; Operational
            </p>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 font-mono">
            {liveModules}
          </h3>
          <div className="mt-2 flex items-center gap-1 text-emerald-600 text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>100% Ready for Execution</span>
          </div>
        </div>

        {/* Scheduled Phase 2 Card */}
        <div 
          onClick={() => setStatusFilter(statusFilter === 'soon' ? 'all' : 'soon')}
          className={`p-4 rounded-xl border shadow-sm flex flex-col justify-between cursor-pointer transition-all ${
            statusFilter === 'soon'
              ? 'bg-amber-50/70 border-amber-300 ring-2 ring-amber-500/20'
              : 'bg-white border-slate-200 hover:border-amber-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Pending / Scheduled
            </p>
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 font-mono">
            {upcomingModules}
          </h3>
          <div className="mt-2 flex items-center gap-1 text-amber-600 text-[11px] font-bold">
            <span>RDF Migration Phase 2</span>
          </div>
        </div>

        {/* System & Oracle Uptime Card */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Oracle 11g Engine
            </p>
            <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Database className="w-3.5 h-3.5" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 font-mono">
            99.98%
          </h3>
          <div className="mt-2 flex items-center gap-1 text-emerald-600 text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>Port 8080 • 2ms Latency</span>
          </div>
        </div>
      </div>

      {/* Department Filter Pills & Status Toggles */}
      <div className="flex items-center justify-between gap-3 overflow-x-auto pb-1 text-xs bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-1.5 flex-nowrap">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" /> Dept:
          </span>

          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All Departments
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Status Toggle buttons */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg shrink-0">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
              statusFilter === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            All ({totalModules})
          </button>
          <button
            onClick={() => setStatusFilter('live')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all flex items-center gap-1.5 ${
              statusFilter === 'live'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500 hover:text-emerald-700'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Live ({liveModules})
          </button>
          <button
            onClick={() => setStatusFilter('soon')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
              statusFilter === 'soon'
                ? 'bg-white text-amber-700 shadow-sm'
                : 'text-slate-500 hover:text-amber-700'
            }`}
          >
            Scheduled ({upcomingModules})
          </button>
        </div>
      </div>
    </div>
  );
}
