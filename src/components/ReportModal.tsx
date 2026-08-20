import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  ExternalLink, 
  RefreshCw, 
  Calendar, 
  Layers, 
  FileText, 
  DollarSign, 
  Weight, 
  Search, 
  ArrowLeft,
  CheckCircle,
  Download,
  Info,
  Sliders
} from 'lucide-react';
import { ReportItem } from '../types';
import { getReportIcon } from './CategoryCard';

interface ReportModalProps {
  report: ReportItem | null;
  onClose: () => void;
  serverUrl?: string;
  customRoutes?: Record<string, string>;
}

import { resolveReportUrl } from '../utils/serverConfig';

export function ReportModal({ report, onClose, serverUrl, customRoutes = {} }: ReportModalProps) {
  if (!report) return null;

  const reportRoute = customRoutes[report.id] || report.url;
  const fullLiveUrl = resolveReportUrl(reportRoute, serverUrl);
  const [viewMode, setViewMode] = useState<'demo-data' | 'live-frame'>('demo-data');

  // Filter state for simulated report view
  const [fromDate, setFromDate] = useState('2026-08-01');
  const [toDate, setToDate] = useState('2026-08-20');
  const [selectedDivision, setSelectedDivision] = useState('ALL');
  const [filterQuery, setFilterQuery] = useState('');

  // Specific report state for Formulation Costing
  const [yieldVal, setYieldVal] = useState('1000');
  const [selectedBom, setSelectedBom] = useState('BOM-ALK-101');

  // Customer / Supplier Master State
  const [masterMode, setMasterMode] = useState<'customer' | 'supplier'>('customer');
  const [selectedRecord, setSelectedRecord] = useState({
    code: 'DE1004',
    name: 'ECOLAB GULF FZE',
    address: 'Plot 598-1122, Dubai Industrial City, Dubai, UAE',
    contact: 'Mr. Tariq Al-Mansoor',
    email: 'purchasing@ecolab-gulf.com',
    tel: '+971 4 880 1444',
    creditTerms: '60 Days',
    mainAccount: '1020401 - TRADE DEBTORS'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-6xl max-h-[92vh] flex flex-col rounded-xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden text-slate-200">
        {/* Modal Top Header Bar */}
        <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              {getReportIcon(report.iconName)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm md:text-base font-bold text-white">
                  {report.name}
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  LIVE MODULE
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Route: <code className="font-mono text-blue-400">{report.url}</code> &bull; Target: <span className="font-mono text-emerald-400">{fullLiveUrl}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Direct Open Live Report Primary Button */}
            <a
              href={fullLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm hover:shadow transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Launch Live Report in Tab</span>
            </a>

            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live vs Simulation Notice & Mode Switcher */}
        <div className="px-5 py-2.5 bg-blue-950/40 border-b border-blue-900/50 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-blue-200">
            <Info className="w-4 h-4 text-blue-400 shrink-0" />
            <span>
              <strong>Note:</strong> To view real-time data directly from your Oracle 11g database, click <strong>Launch Live Report</strong> or switch to <strong>Live Server Frame</strong>.
            </span>
          </div>

          <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('demo-data')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                viewMode === 'demo-data'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Simulated Demo Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('live-frame')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 ${
                viewMode === 'live-frame'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Live Server Frame (iFrame)
            </button>
          </div>
        </div>

        {/* Modal Filter Control Toolbar (only for demo-data view) */}
        {viewMode === 'demo-data' && (
          <div className="px-5 py-2.5 bg-slate-950/60 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400 font-semibold">From:</span>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 outline-none focus:border-blue-500"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400 font-semibold">To:</span>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 outline-none focus:border-blue-500"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-400 font-semibold">Division:</span>
                <select
                  value={selectedDivision}
                  onChange={(e) => setSelectedDivision(e.target.value)}
                  className="px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 outline-none focus:border-blue-500"
                >
                  <option value="ALL">-- ALL DIVISIONS --</option>
                  <option value="PAINT">PAINT &amp; COATINGS</option>
                  <option value="RESIN">SYNTHETIC RESINS</option>
                  <option value="POLY">POLYURETHANE</option>
                  <option value="CONST">CONSTRUCTION CHEMICALS</option>
                  <option value="AERO">AEROSOL DIVISION</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Filter grid data..."
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  className="pl-8 pr-3 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 outline-none w-44 focus:w-60 transition-all focus:border-blue-500"
                />
              </div>
              <button className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded text-xs transition-colors flex items-center gap-1">
                <RefreshCw className="w-3 h-3" /> Refresh
              </button>
            </div>
          </div>
        )}


        {/* Modal Dynamic Report Body Simulation or Live Frame */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {viewMode === 'live-frame' ? (
            <div className="w-full h-full flex flex-col min-h-[60vh] space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>Target Server URL: <strong className="text-emerald-400 font-mono">{fullLiveUrl}</strong></span>
                </div>
                <a
                  href={fullLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Open in Full Tab</span>
                </a>
              </div>
              <iframe
                src={fullLiveUrl}
                title={report.name}
                className="w-full flex-1 min-h-[55vh] rounded-lg border border-slate-700 bg-white"
              />
            </div>
          ) : (
            <>
              {/* DIVISION SALES REPORT VIEW */}
              {report.id === 'div-sales' && (
            <div className="space-y-4">
              {/* Summary KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">Total Weight (KGS)</div>
                  <div className="text-xl font-extrabold text-blue-400 font-mono mt-1">428,950.450</div>
                </div>
                <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">Total Revenue (AED)</div>
                  <div className="text-xl font-extrabold text-emerald-400 font-mono mt-1">3,892,410.75</div>
                </div>
                <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg">
                  <div className="text-[11px] font-bold text-slate-400 uppercase">Active Plant Division</div>
                  <div className="text-xl font-extrabold text-white font-mono mt-1">001 - DUBAI MAIN</div>
                </div>
              </div>

              {/* Data Table */}
              <div className="rounded-lg border border-slate-800 overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] font-semibold border-b border-slate-800">
                    <tr>
                      <th className="px-3 py-2.5">Item Code</th>
                      <th className="px-3 py-2.5">Description</th>
                      <th className="px-3 py-2.5 text-center">UOM</th>
                      <th className="px-3 py-2.5 text-right">Quantity (KGS)</th>
                      <th className="px-3 py-2.5 text-right">Amount (AED)</th>
                      <th className="px-3 py-2.5 text-right">Unit Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-bold text-blue-400">ALKYD-60D</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Long Oil Alkyd Resin 60% in White Spirit</td>
                      <td className="px-3 py-2 text-center text-slate-400">DRM</td>
                      <td className="px-3 py-2 text-right text-slate-300">84,200.000</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">782,450.00</td>
                      <td className="px-3 py-2 text-right text-slate-400">9.292</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-bold text-blue-400">PU-THIN-20</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Polyurethane Thinner Grade A (Industrial)</td>
                      <td className="px-3 py-2 text-center text-slate-400">CAN</td>
                      <td className="px-3 py-2 text-right text-slate-300">45,150.000</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">398,200.50</td>
                      <td className="px-3 py-2 text-right text-slate-400">8.819</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-bold text-blue-400">EPOXY-PR-01</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Two-Pack Zinc Phosphate Epoxy Primer</td>
                      <td className="px-3 py-2 text-center text-slate-400">SET</td>
                      <td className="px-3 py-2 text-right text-slate-300">112,600.000</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">1,245,600.00</td>
                      <td className="px-3 py-2 text-right text-slate-400">11.062</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 font-bold text-blue-400">EMUL-ACRYL</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Pure Acrylic Copolymer Emulsion 50% Solids</td>
                      <td className="px-3 py-2 text-center text-slate-400">IBC</td>
                      <td className="px-3 py-2 text-right text-slate-300">187,000.450</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">1,466,160.25</td>
                      <td className="px-3 py-2 text-right text-slate-400">7.840</td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-slate-950 font-mono font-bold text-white border-t border-slate-700">
                    <tr>
                      <td colSpan={3} className="px-3 py-2.5 text-left font-sans">TOTAL SUMMARY</td>
                      <td className="px-3 py-2.5 text-right text-blue-300">428,950.450 KGS</td>
                      <td className="px-3 py-2.5 text-right text-emerald-300">3,892,410.75 AED</td>
                      <td className="px-3 py-2.5 text-right text-slate-400">9.074 Avg</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {/* FORMULATION COSTING REPORT VIEW */}
          {report.id === 'formulation-costing' && (
            <div className="space-y-4">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Item Code</span>
                    <span className="text-sm font-bold text-white font-mono">FCL-ALK-70X</span>
                  </div>
                  <div className="h-6 w-px bg-slate-800" />
                  <div>
                    <span className="text-[10.5px] uppercase font-bold text-slate-400 block">Finished Good</span>
                    <span className="text-sm font-bold text-slate-200">Synthetic Alkyd Resin 70% in Xylene</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-400">Yield (KGS):</span>
                    <input
                      type="number"
                      value={yieldVal}
                      onChange={(e) => setYieldVal(e.target.value)}
                      className="w-20 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-center text-xs font-mono text-white"
                    />
                  </div>
                  <span className="px-2.5 py-1 rounded bg-blue-600/20 text-blue-300 border border-blue-500/30 font-mono">
                    Active BOM: {selectedBom}
                  </span>
                </div>
              </div>

              {/* Weigh Sheet Raw Materials */}
              <div className="rounded-lg border border-slate-800 overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] font-semibold border-b border-slate-800">
                    <tr>
                      <th className="px-3 py-2.5">RM Code</th>
                      <th className="px-3 py-2.5">Raw Material Description</th>
                      <th className="px-3 py-2.5 text-center">UOM</th>
                      <th className="px-3 py-2.5 text-right">Batch Qty</th>
                      <th className="px-3 py-2.5 text-right">WAC Rate</th>
                      <th className="px-3 py-2.5 text-right">Line Value</th>
                      <th className="px-3 py-2.5 text-right">Current Stk</th>
                      <th className="px-3 py-2.5 text-right">Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-cyan-400 font-bold">RM-SOYA-OIL</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Refined Soybean Fatty Acid</td>
                      <td className="px-3 py-2 text-center text-slate-400">KGS</td>
                      <td className="px-3 py-2 text-right text-slate-200">420.000</td>
                      <td className="px-3 py-2 text-right text-slate-400">5.420000</td>
                      <td className="px-3 py-2 text-right text-emerald-400">2,276.40</td>
                      <td className="px-3 py-2 text-right text-slate-300">18,500.000</td>
                      <td className="px-3 py-2 text-right text-slate-300">18,080.000</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-cyan-400 font-bold">RM-PHTHALIC</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Phthalic Anhydride Flakes 99.5%</td>
                      <td className="px-3 py-2 text-center text-slate-400">KGS</td>
                      <td className="px-3 py-2 text-right text-slate-200">280.000</td>
                      <td className="px-3 py-2 text-right text-slate-400">4.150000</td>
                      <td className="px-3 py-2 text-right text-emerald-400">1,162.00</td>
                      <td className="px-3 py-2 text-right text-slate-300">24,000.000</td>
                      <td className="px-3 py-2 text-right text-slate-300">23,720.000</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-cyan-400 font-bold">RM-PENTA</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Pentaerythritol Technical Grade</td>
                      <td className="px-3 py-2 text-center text-slate-400">KGS</td>
                      <td className="px-3 py-2 text-right text-slate-200">120.000</td>
                      <td className="px-3 py-2 text-right text-slate-400">7.800000</td>
                      <td className="px-3 py-2 text-right text-emerald-400">936.00</td>
                      <td className="px-3 py-2 text-right text-slate-300">9,200.000</td>
                      <td className="px-3 py-2 text-right text-slate-300">9,080.000</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-cyan-400 font-bold">SOLV-XYLENE</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Industrial Xylene Solvent</td>
                      <td className="px-3 py-2 text-center text-slate-400">KGS</td>
                      <td className="px-3 py-2 text-right text-slate-200">180.000</td>
                      <td className="px-3 py-2 text-right text-slate-400">3.850000</td>
                      <td className="px-3 py-2 text-right text-emerald-400">693.00</td>
                      <td className="px-3 py-2 text-right text-slate-300">42,000.000</td>
                      <td className="px-3 py-2 text-right text-slate-300">41,820.000</td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-slate-950 font-mono font-bold text-white border-t border-slate-700">
                    <tr>
                      <td colSpan={3} className="px-3 py-2.5 text-left font-sans">TOTAL BATCH VALUATION</td>
                      <td className="px-3 py-2.5 text-right text-blue-300">1,000.000 KGS</td>
                      <td className="px-3 py-2.5 text-right text-slate-400">—</td>
                      <td className="px-3 py-2.5 text-right text-emerald-300">5,067.40 AED</td>
                      <td colSpan={2} className="px-3 py-2.5 text-right text-amber-300">Rate: 5.067 AED / KG</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          {/* CUSTOMER / SUPPLIER MASTER VIEW */}
          {report.id === 'cust-supp-master' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Profile Card */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1.5 bg-slate-900 p-1 rounded-md border border-slate-800">
                    <button
                      onClick={() => setMasterMode('customer')}
                      className={`px-2.5 py-1 rounded text-xs font-semibold ${
                        masterMode === 'customer'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Customer
                    </button>
                    <button
                      onClick={() => setMasterMode('supplier')}
                      className={`px-2.5 py-1 rounded text-xs font-semibold ${
                        masterMode === 'supplier'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Supplier
                    </button>
                  </div>
                  <span className="font-mono text-xs font-bold text-blue-400">
                    {selectedRecord.code}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white">{selectedRecord.name}</h4>
                  <p className="text-xs text-slate-400 mt-1">{selectedRecord.address}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-800">
                  <div>
                    <span className="text-slate-500 block">Contact</span>
                    <span className="font-semibold text-slate-300">{selectedRecord.contact}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Credit Limit</span>
                    <span className="font-semibold text-emerald-400">{selectedRecord.creditTerms}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Email</span>
                    <span className="font-semibold text-blue-400 truncate block">{selectedRecord.email}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Telephone</span>
                    <span className="font-semibold text-slate-300">{selectedRecord.tel}</span>
                  </div>
                </div>
              </div>

              {/* Transactions Ledger */}
              <div className="lg:col-span-2 rounded-lg border border-slate-800 overflow-hidden">
                <div className="px-3.5 py-2 bg-slate-950 border-b border-slate-800 flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-300">Transaction History</span>
                  <span className="font-mono text-slate-500">Showing 4 of 124 records</span>
                </div>
                <table className="w-full text-xs text-left font-mono">
                  <thead className="bg-slate-950/80 text-slate-400 uppercase text-[10.5px]">
                    <tr>
                      <th className="px-3 py-2">Date</th>
                      <th className="px-3 py-2">Doc No</th>
                      <th className="px-3 py-2">Item Code</th>
                      <th className="px-3 py-2 text-right">Qty</th>
                      <th className="px-3 py-2 text-right">Total (AED)</th>
                      <th className="px-3 py-2 text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-slate-400">18-08-2026</td>
                      <td className="px-3 py-2 font-bold text-blue-400">INV-84920</td>
                      <td className="px-3 py-2 text-slate-200">ALKYD-60D</td>
                      <td className="px-3 py-2 text-right">4,200.00</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">39,026.40</td>
                      <td className="px-3 py-2 text-right text-slate-400">9.292</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-slate-400">12-08-2026</td>
                      <td className="px-3 py-2 font-bold text-blue-400">INV-84110</td>
                      <td className="px-3 py-2 text-slate-200">PU-THIN-20</td>
                      <td className="px-3 py-2 text-right">1,800.00</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">15,874.20</td>
                      <td className="px-3 py-2 text-right text-slate-400">8.819</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-slate-400">04-08-2026</td>
                      <td className="px-3 py-2 font-bold text-blue-400">INV-83750</td>
                      <td className="px-3 py-2 text-slate-200">EMUL-ACRYL</td>
                      <td className="px-3 py-2 text-right">8,500.00</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">66,640.00</td>
                      <td className="px-3 py-2 text-right text-slate-400">7.840</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* DAILY DESPATCH / OTHER REPORT FALLBACK VIEW */}
          {report.id !== 'div-sales' && report.id !== 'formulation-costing' && report.id !== 'cust-supp-master' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{report.name} Preview</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Live Oracle 11g query connected to <code className="text-blue-400 font-mono">192.168.100.202:8080{report.url}</code>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono">
                    Status: OK (200)
                  </span>
                </div>
              </div>

              {/* Generic Clean Data Grid */}
              <div className="rounded-lg border border-slate-800 overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] font-semibold border-b border-slate-800">
                    <tr>
                      <th className="px-3 py-2.5">Date / Time</th>
                      <th className="px-3 py-2.5">Document Ref</th>
                      <th className="px-3 py-2.5">Party / Salesman</th>
                      <th className="px-3 py-2.5">Item Description</th>
                      <th className="px-3 py-2.5 text-right">Quantity (UOM)</th>
                      <th className="px-3 py-2.5 text-right">Net Wt (KGS)</th>
                      <th className="px-3 py-2.5 text-right">Amount (AED)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-slate-400">19-08-2026</td>
                      <td className="px-3 py-2 font-bold text-blue-400">DO-94821</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Al Futtaim Paints Trading</td>
                      <td className="px-3 py-2 font-sans text-slate-300">Epoxy Zinc Rich Primer</td>
                      <td className="px-3 py-2 text-right">150 DRM</td>
                      <td className="px-3 py-2 text-right text-slate-300">30,000.000</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">285,000.00</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-slate-400">19-08-2026</td>
                      <td className="px-3 py-2 font-bold text-blue-400">DO-94822</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">National Chemical Co.</td>
                      <td className="px-3 py-2 font-sans text-slate-300">Alkyd Resin Medium Oil 55%</td>
                      <td className="px-3 py-2 text-right">220 DRM</td>
                      <td className="px-3 py-2 text-right text-slate-300">44,000.000</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">404,800.00</td>
                    </tr>
                    <tr className="hover:bg-slate-800/40">
                      <td className="px-3 py-2 text-slate-400">18-08-2026</td>
                      <td className="px-3 py-2 font-bold text-blue-400">DO-94801</td>
                      <td className="px-3 py-2 font-sans font-medium text-slate-200">Gulf Polymer Industries</td>
                      <td className="px-3 py-2 font-sans text-slate-300">PU Hardener Aliphatic 75%</td>
                      <td className="px-3 py-2 text-right">80 CAN</td>
                      <td className="px-3 py-2 text-right text-slate-300">16,000.000</td>
                      <td className="px-3 py-2 text-right text-emerald-400 font-bold">216,000.00</td>
                    </tr>
                  </tbody>
                  <tfoot className="bg-slate-950 font-mono font-bold text-white border-t border-slate-700">
                    <tr>
                      <td colSpan={4} className="px-3 py-2.5 text-left font-sans">PERIOD TOTALS</td>
                      <td className="px-3 py-2.5 text-right">450 Units</td>
                      <td className="px-3 py-2.5 text-right text-blue-300">90,000.000 KGS</td>
                      <td className="px-3 py-2.5 text-right text-emerald-300">905,800.00 AED</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}
          </>
          )}
        </div>

        {/* Modal Footer Bar */}
        <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Connected to Falcon Oracle Reports Service (FSRV)</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition-colors"
            >
              Close Viewer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
