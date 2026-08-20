import { CategoryGroup, ReportItem } from '../types';

export const PORTAL_CATEGORIES: CategoryGroup[] = [
  {
    id: 'sales',
    name: 'Sales Analytics',
    iconName: 'TrendingUp',
    accentColor: '#3b82f6', // blue
    badgeBg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    reports: [
      {
        id: 'div-sales',
        name: 'Division Sales (Item Drill-Down)',
        url: '/sales-report/',
        status: 'live',
        category: 'Sales Analytics',
        description: 'Plant-wise breakdown of weight (KGS) and AED revenue with item drilldown and sales history.',
        code: 'SLS-01',
        iconName: 'Layers',
        tags: ['division', 'plant', 'drill-down', 'revenue', 'weight'],
        isPopular: true
      },
      {
        id: 'avg-sales',
        name: 'Average Sales Analysis',
        url: '/sales-analysis/',
        status: 'live',
        category: 'Sales Analytics',
        description: '12-month rolling sales quantity, unit price curve vs historic WAC & margin projection slider.',
        code: 'SLS-02',
        iconName: 'LineChart',
        tags: ['12-month', 'wac', 'trend', 'margin', 'projection'],
        isPopular: true
      },
      {
        id: 'cust-sales-date',
        name: 'Customerwise Sales & Date',
        url: '#',
        status: 'soon',
        category: 'Sales Analytics',
        description: 'Chronological sales summary mapped by customer account and ledger timestamps.',
        code: 'SLS-03',
        iconName: 'Calendar',
        tags: ['customer', 'date', 'timeline']
      },
      {
        id: 'cust-supp-master',
        name: 'Customer / Supplier Master',
        url: '/customer-supplier-master/',
        status: 'live',
        category: 'Sales Analytics',
        description: 'Address profiles, credit terms, phone, email, and live transaction ledger history.',
        code: 'SLS-04',
        iconName: 'Users',
        tags: ['customer', 'supplier', 'profile', 'contact', 'transactions'],
        isPopular: true
      },
      {
        id: 'sales-product-ig',
        name: 'Sales by Product (IG-wise)',
        url: '#',
        status: 'soon',
        category: 'Sales Analytics',
        description: 'Item group hierarchy aggregation with divisional product line revenue tracking.',
        code: 'SLS-05',
        iconName: 'Boxes',
        tags: ['product', 'item-group', 'ig-wise']
      },
      {
        id: 'salesman-sales',
        name: 'Salesmanwise Sales Report',
        url: '/salesman-sales-report/',
        status: 'live',
        category: 'Sales Analytics',
        description: 'Sales representative performance nested by company division and customer orders.',
        code: 'SLS-06',
        iconName: 'UserCheck',
        tags: ['salesman', 'performance', 'invoices', 'commission'],
        isPopular: true
      },
      {
        id: 'salesman-contrib',
        name: 'Salesmanwise Sales Analysis',
        url: '/reports/salesman-contribution',
        status: 'live',
        category: 'Sales Analytics',
        description: 'Executive contribution pie chart with weight share and AED valuation distribution.',
        code: 'SLS-07',
        iconName: 'PieChart',
        tags: ['salesman', 'pie-chart', 'contribution', 'share']
      },
      {
        id: 'sales-return',
        name: 'Sales Return Item Report',
        url: '/sales-return-report/',
        status: 'live',
        category: 'Sales Analytics',
        description: 'Audit report of customer return credit notes grouped by country, location, and document.',
        code: 'SLS-08',
        iconName: 'RotateCcw',
        tags: ['sales-return', 'credit-notes', 'rejection', 'audit']
      },
      {
        id: 'pending-so',
        name: 'Pending Sales Order - Product Wise',
        url: '/pending-so-report/',
        status: 'live',
        category: 'Sales Analytics',
        description: 'Backlog tracking of unfulfilled sales orders, booking qty, dispatched qty & live stock.',
        code: 'SLS-09',
        iconName: 'ClockAlert',
        tags: ['pending', 'backlog', 'sales-order', 'current-stock'],
        isPopular: true
      },
      {
        id: 'sales-analytics-multi',
        name: 'Sales Analytics (Multi-Dimension)',
        url: '/sales-analytics-report/',
        status: 'live',
        category: 'Sales Analytics',
        description: 'Dynamic grouping by Country, Item Group, Customer, and Salesman with recursive subtotals.',
        code: 'SLS-10',
        iconName: 'Network',
        tags: ['multidimension', 'cube', 'pivot', 'country', 'custom-grouping']
      }
    ]
  },
  {
    id: 'dispatch',
    name: 'Dispatch & Logistics',
    iconName: 'Truck',
    accentColor: '#06b6d4', // cyan
    badgeBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    reports: [
      {
        id: 'daily-despatch',
        name: 'Daily Despatch Report',
        url: '/dispatch-report/',
        status: 'live',
        category: 'Dispatch & Logistics',
        description: 'Daily delivery order (DO) registry with net weight, item specs, and division totals.',
        code: 'LOG-01',
        iconName: 'ClipboardList',
        tags: ['despatch', 'do', 'delivery', 'logistics', 'daily'],
        isPopular: true
      },
      {
        id: 'do-invoice-tracking',
        name: 'DO & Invoice Tracking',
        url: '#',
        status: 'soon',
        category: 'Dispatch & Logistics',
        description: 'Cross-reference DO numbers with generated fiscal tax invoices and gate pass tickets.',
        code: 'LOG-02',
        iconName: 'FileCheck',
        tags: ['do', 'invoice', 'gatepass', 'tracking']
      },
      {
        id: 'dispatch-loading-bay',
        name: 'Dispatch Loading Bay',
        url: '#',
        status: 'soon',
        category: 'Dispatch & Logistics',
        description: 'Live status monitor of vehicle queue, bay allocations, and driver verification.',
        code: 'LOG-03',
        iconName: 'Warehouse',
        tags: ['bay', 'loading', 'trucks', 'queue']
      }
    ]
  },
  {
    id: 'procurement',
    name: 'Procurement & Purchase',
    iconName: 'ShoppingCart',
    accentColor: '#eab308', // amber
    badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    reports: [
      {
        id: 'foreign-purchase',
        name: 'Foreign Purchase Report',
        url: '#',
        status: 'soon',
        category: 'Procurement & Purchase',
        description: 'Import LC tracking, customs clearances, freight rates, and supplier foreign invoices.',
        code: 'PUR-01',
        iconName: 'Globe',
        tags: ['import', 'foreign', 'lc', 'customs']
      },
      {
        id: 'pending-po',
        name: 'Pending Purchase Orders',
        url: '#',
        status: 'soon',
        category: 'Procurement & Purchase',
        description: 'Outstanding raw material purchase orders awaiting supplier delivery or GRN.',
        code: 'PUR-02',
        iconName: 'FileClock',
        tags: ['po', 'pending-po', 'grn', 'suppliers']
      },
      {
        id: 'pending-lpo-approval',
        name: 'Pending LPOs for Approval',
        url: '#',
        status: 'soon',
        category: 'Procurement & Purchase',
        description: 'Managerial sign-off workflow for local purchase orders above threshold limits.',
        code: 'PUR-03',
        iconName: 'BadgeCheck',
        tags: ['lpo', 'approval', 'workflow', 'authorization']
      }
    ]
  },
  {
    id: 'production',
    name: 'Production & Manufacturing',
    iconName: 'Factory',
    accentColor: '#10b981', // emerald
    badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    reports: [
      {
        id: 'formulation-costing',
        name: 'Formulation Costing',
        url: '/formulation-costing/',
        status: 'live',
        category: 'Production & Manufacturing',
        description: 'Weigh sheet batch card calculator, active BOM explosion, WAC valuation & PDF/Word/Excel exports.',
        code: 'PRD-01',
        iconName: 'FlaskConical',
        tags: ['bom', 'formulation', 'costing', 'batch-card', 'yield', 'wac'],
        isPopular: true
      },
      {
        id: 'stock-adjustment',
        name: 'Stock Adjustment (Requisition)',
        url: '/stock-adjustment/',
        status: 'live',
        category: 'Production & Manufacturing',
        description: 'Auto work-order reversal and manual inventory adjustment requisitions (RADJ) with approvals.',
        code: 'PRD-02',
        iconName: 'SlidersHorizontal',
        tags: ['radj', 'stock-adjustment', 'work-order', 'requisition'],
        isPopular: true
      },
      {
        id: 'raw-material-division',
        name: 'Raw Material by Division',
        url: '#',
        status: 'soon',
        category: 'Production & Manufacturing',
        description: 'Chemical feedstocks inventory grouped by production plant and storage tanks.',
        code: 'PRD-03',
        iconName: 'Cylinder',
        tags: ['raw-material', 'division', 'tanks']
      },
      {
        id: 'production-history',
        name: 'Production History',
        url: '#',
        status: 'soon',
        category: 'Production & Manufacturing',
        description: 'Historical batch output logs, yield efficiency variances, and operator shifts.',
        code: 'PRD-04',
        iconName: 'History',
        tags: ['history', 'batches', 'shifts', 'yield']
      }
    ]
  },
  {
    id: 'taxation',
    name: 'Taxation & VAT',
    iconName: 'Receipt',
    accentColor: '#f97316', // orange
    badgeBg: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    reports: [
      {
        id: 'vat-output',
        name: 'VAT Output - Main A/c Report',
        url: '#',
        status: 'soon',
        category: 'Taxation & VAT',
        description: 'Federal Tax Authority (FTA) 5% VAT reconciliation for taxable domestic sales.',
        code: 'TAX-01',
        iconName: 'Calculator',
        tags: ['vat', 'fta', 'tax', 'output-vat']
      },
      {
        id: 'tax-credit-note',
        name: 'TAX Credit Note Print',
        url: '#',
        status: 'soon',
        category: 'Taxation & VAT',
        description: 'Standardized tax credit adjustment note printing aligned with UAE FTA e-invoicing standards.',
        code: 'TAX-02',
        iconName: 'Printer',
        tags: ['credit-note', 'tax-invoice', 'print']
      }
    ]
  },
  {
    id: 'finance',
    name: 'Finance & Accounts',
    iconName: 'Landmark',
    accentColor: '#8b5cf6', // purple
    badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    reports: [
      {
        id: 'bank-voucher',
        name: 'Bank Voucher Report',
        url: '#',
        status: 'soon',
        category: 'Finance & Accounts',
        description: 'Bank payment vouchers (BPV), receipt vouchers (BRV), and cheque clearance status.',
        code: 'FIN-01',
        iconName: 'CreditCard',
        tags: ['voucher', 'bank', 'cheque', 'payment']
      },
      {
        id: 'employee-records',
        name: 'Employee Records',
        url: '#',
        status: 'soon',
        category: 'Finance & Accounts',
        description: 'Staff directory, department allocations, visa expiries, and payroll cost centers.',
        code: 'FIN-02',
        iconName: 'Contact2',
        tags: ['employee', 'hr', 'payroll', 'records']
      }
    ]
  }
];

export const SYSTEM_METRICS = {
  totalModules: 24,
  liveModules: 10,
  upcomingModules: 14,
  serverHost: '192.168.100.202:8080',
  oracleEngine: 'Oracle 11g Enterprise (FSRV)',
  dbSid: 'SALE / FCL1',
  isoBadge: 'ISO 9001:2015, 14001:2015 & 22716:2007'
};

export const MODERN_MENU_HTML_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Falcon Chemicals (L.L.C.) — Enterprise Reporting Portal</title>
    <!-- Google Fonts for Ultra-Clean Enterprise Typography -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg-base: #F1F5F9;
            --bg-surface: #ffffff;
            --bg-card: #ffffff;
            --bg-card-hover: #f8fafc;
            --border: #e2e8f0;
            --border-hover: #3b82f6;
            --text-primary: #0f172a;
            --text-secondary: #475569;
            --text-muted: #94a3b8;
            --brand-blue: #2563eb;
            --brand-cyan: #0284c7;
            --brand-emerald: #10b981;
            --brand-amber: #f59e0b;
            --brand-red: #ef4444;
            --badge-live-bg: #dcfce7;
            --badge-live-text: #15803d;
            --badge-live-border: #86efac;
            --badge-soon-bg: #f1f5f9;
            --badge-soon-text: #64748b;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        body {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background-color: var(--bg-base);
            color: var(--text-primary);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            -webkit-font-smoothing: antialiased;
        }

        /* Top Executive Navigation Bar */
        .topbar {
            background: #0F172A;
            border-bottom: 1px solid #1e293b;
            padding: 10px 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .brand-block {
            display: flex;
            align-items: center;
            gap: 14px;
        }

        .brand-logo {
            height: 38px;
            width: auto;
            filter: drop-shadow(0 2px 8px rgba(239, 68, 68, 0.3));
        }

        .brand-text h1 {
            font-size: 16px;
            font-weight: 800;
            letter-spacing: -0.2px;
            color: #ffffff;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .brand-text h1 span {
            font-weight: 500;
            color: var(--text-secondary);
            font-size: 14px;
        }

        .brand-tagline {
            font-size: 11px;
            color: #ef4444;
            font-weight: 600;
            letter-spacing: 0.3px;
        }

        .engine-pill {
            background: rgba(30, 41, 59, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 5px 12px;
            border-radius: 9999px;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 12px;
            color: var(--text-secondary);
            font-family: 'JetBrains Mono', monospace;
        }

        .live-dot {
            width: 8px;
            height: 8px;
            background-color: var(--brand-emerald);
            border-radius: 50%;
            box-shadow: 0 0 8px #10b981;
            animation: pulse-glow 2s infinite;
        }

        @keyframes pulse-glow {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(0.85); }
        }

        /* 18.5" Optimized Dashboard Canvas (Fluid & Tight Margin Control) */
        .container {
            max-width: 1440px;
            width: 95%;
            margin: 16px auto 32px auto;
            flex: 1;
        }

        /* Quick Filter & Stats Bar */
        .controls-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
            gap: 16px;
            flex-wrap: wrap;
        }

        .search-box {
            position: relative;
            flex: 1;
            max-width: 480px;
        }

        .search-box input {
            width: 100%;
            background: rgba(17, 24, 39, 0.8);
            border: 1px solid var(--border);
            border-radius: 8px;
            padding: 8px 14px 8px 36px;
            color: #fff;
            font-size: 13px;
            outline: none;
            transition: all 0.2s;
        }

        .search-box input:focus {
            border-color: var(--brand-blue);
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
            background: rgba(17, 24, 39, 1);
        }

        .search-icon {
            position: absolute;
            left: 12px;
            top: 50%;
            transform: translateY(-50%);
            color: var(--text-muted);
            font-size: 14px;
            pointer-events: none;
        }

        .stats-pills {
            display: flex;
            gap: 8px;
        }

        .stat-badge {
            background: rgba(17, 24, 39, 0.6);
            border: 1px solid var(--border);
            padding: 4px 10px;
            border-radius: 6px;
            font-size: 12px;
            color: var(--text-secondary);
        }

        .stat-badge strong {
            color: var(--text-primary);
        }

        /* 3-Column Enterprise Grid for 18.5" Screens */
        .modules-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
        }

        @media (max-width: 1100px) {
            .modules-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 720px) {
            .modules-grid { grid-template-columns: 1fr; }
        }

        /* Category Card */
        .category-card {
            background: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: 10px;
            backdrop-filter: blur(8px);
            overflow: hidden;
            display: flex;
            flex-direction: column;
            transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
        }

        .category-card:hover {
            border-color: var(--border-hover);
            box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.5);
            transform: translateY(-2px);
        }

        .card-header {
            padding: 10px 14px;
            background: rgba(255, 255, 255, 0.02);
            border-bottom: 1px solid var(--border);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .card-header h2 {
            font-size: 13.5px;
            font-weight: 700;
            color: #f1f5f9;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .category-indicator {
            width: 4px;
            height: 14px;
            border-radius: 2px;
            background: var(--brand-blue);
        }
        .cat-dispatch { background: var(--brand-cyan); }
        .cat-purchase { background: var(--brand-amber); }
        .cat-production { background: var(--brand-emerald); }
        .cat-taxation { background: var(--brand-red); }
        .cat-finance { background: #a855f7; }

        .item-count {
            font-size: 11px;
            color: var(--text-muted);
            font-family: 'JetBrains Mono', monospace;
        }

        /* Report List Items */
        .report-list {
            list-style: none;
            padding: 4px 0;
            margin: 0;
            flex: 1;
        }

        .report-list li {
            border-bottom: 1px solid rgba(255, 255, 255, 0.03);
        }

        .report-list li:last-child {
            border-bottom: none;
        }

        .report-link {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 14px;
            text-decoration: none;
            color: var(--text-secondary);
            font-size: 12.5px;
            font-weight: 500;
            transition: all 0.15s ease;
        }

        .report-link:not(.disabled):hover {
            background: rgba(59, 130, 246, 0.08);
            color: #ffffff;
            padding-left: 17px;
        }

        .report-name {
            display: flex;
            align-items: center;
            gap: 6px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            padding-right: 8px;
        }

        .badge {
            font-size: 10px;
            padding: 2px 7px;
            border-radius: 4px;
            font-weight: 700;
            letter-spacing: 0.4px;
            text-transform: uppercase;
            font-family: 'JetBrains Mono', monospace;
            flex-shrink: 0;
        }

        .badge-live {
            background: var(--badge-live-bg);
            color: var(--badge-live-text);
            border: 1px solid var(--badge-live-border);
        }

        .badge-soon {
            background: var(--badge-soon-bg);
            color: var(--badge-soon-text);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .report-link.disabled {
            color: var(--text-muted);
            cursor: not-allowed;
            opacity: 0.6;
        }

        /* Footer Info */
        .footer {
            border-top: 1px solid var(--border);
            padding: 10px 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 11.5px;
            color: var(--text-muted);
            background: rgba(15, 23, 42, 0.6);
        }

        .footer-left {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .shortcut-hint {
            background: rgba(255,255,255,0.06);
            border: 1px solid var(--border);
            padding: 2px 6px;
            border-radius: 4px;
            font-family: monospace;
            font-size: 10.5px;
        }
    </style>
</head>
<body>

<header class="topbar">
    <div class="brand-block">
        <img src="/static/img/logo.png" alt="Falcon Chemicals" class="brand-logo" onerror="this.style.display='none'">
        <div class="brand-text">
            <h1>Falcon Chemicals (L.L.C.) <span>&mdash; Enterprise Portal for Oracle Reports</span></h1>
            <div class="brand-tagline">An ISO 9001:2015, 14001:2015 & 22716:2007 Certified Company</div>
        </div>
    </div>
    <div class="engine-pill">
        <span class="live-dot"></span>
        <span>Oracle 11g Engine (FSRV)</span>
    </div>
</header>

<main class="container">
    <div class="controls-row">
        <div class="search-box">
            <span class="search-icon">&#128269;</span>
            <input type="text" id="reportSearch" placeholder="Quick search reports (Press '/' or Ctrl+K)..." autocomplete="off" oninput="filterReports()">
        </div>
        <div class="stats-pills">
            <span class="stat-badge">Total Reports: <strong>24</strong></span>
            <span class="stat-badge">Live Active: <strong style="color:#34d399;">10</strong></span>
            <span class="stat-badge">Host: <strong>192.168.100.202:8080</strong></span>
        </div>
    </div>

    <div class="modules-grid">
        <!-- Category 1: Sales Analytics -->
        <div class="category-card" data-category="sales">
            <div class="card-header">
                <h2><span class="category-indicator"></span>Sales Analytics</h2>
                <span class="item-count">7 Live / 10</span>
            </div>
            <ul class="report-list">
                <li><a href="/sales-report/" class="report-link"><span class="report-name">Division Sales (Item Drill-Down)</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="/sales-analysis/" class="report-link"><span class="report-name">Average Sales Analysis</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">Customerwise Sales &amp; Date</span><span class="badge badge-soon">SOON</span></a></li>
                <li><a href="/customer-supplier-master/" class="report-link"><span class="report-name">Customer / Supplier Master</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">Sales by Product (IG-wise)</span><span class="badge badge-soon">SOON</span></a></li>
                <li><a href="/salesman-sales-report/" class="report-link"><span class="report-name">Salesmanwise Sales Report</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="/reports/salesman-contribution" class="report-link"><span class="report-name">Salesmanwise Sales Analysis</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="/sales-return-report/" class="report-link"><span class="report-name">Sales Return Item Report</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="/pending-so-report/" class="report-link"><span class="report-name">Pending Sales Order - Product Wise</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="/sales-analytics-report/" class="report-link"><span class="report-name">Sales Analytics (Multi-Dimension)</span><span class="badge badge-live">LIVE</span></a></li>
            </ul>
        </div>

        <!-- Category 2: Dispatch & Logistics -->
        <div class="category-card" data-category="dispatch">
            <div class="card-header">
                <h2><span class="category-indicator cat-dispatch"></span>Dispatch &amp; Logistics</h2>
                <span class="item-count">1 Live / 3</span>
            </div>
            <ul class="report-list">
                <li><a href="/dispatch-report/" class="report-link"><span class="report-name">Daily Despatch Report</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">DO &amp; Invoice Tracking</span><span class="badge badge-soon">SOON</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">Dispatch Loading Bay</span><span class="badge badge-soon">SOON</span></a></li>
            </ul>
        </div>

        <!-- Category 3: Procurement & Purchase -->
        <div class="category-card" data-category="procurement">
            <div class="card-header">
                <h2><span class="category-indicator cat-purchase"></span>Procurement &amp; Purchase</h2>
                <span class="item-count">0 Live / 3</span>
            </div>
            <ul class="report-list">
                <li><a href="#" class="report-link disabled"><span class="report-name">Foreign Purchase Report</span><span class="badge badge-soon">SOON</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">Pending Purchase Orders</span><span class="badge badge-soon">SOON</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">Pending LPOs for Approval</span><span class="badge badge-soon">SOON</span></a></li>
            </ul>
        </div>

        <!-- Category 4: Production & Manufacturing -->
        <div class="category-card" data-category="production">
            <div class="card-header">
                <h2><span class="category-indicator cat-production"></span>Production &amp; Manufacturing</h2>
                <span class="item-count">2 Live / 4</span>
            </div>
            <ul class="report-list">
                <li><a href="/formulation-costing/" class="report-link"><span class="report-name">Formulation Costing</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="/stock-adjustment/" class="report-link"><span class="report-name">Stock Adjustment (Requisition)</span><span class="badge badge-live">LIVE</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">Raw Material by Division</span><span class="badge badge-soon">SOON</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">Production History</span><span class="badge badge-soon">SOON</span></a></li>
            </ul>
        </div>

        <!-- Category 5: Taxation & VAT -->
        <div class="category-card" data-category="taxation">
            <div class="card-header">
                <h2><span class="category-indicator cat-taxation"></span>Taxation &amp; VAT</h2>
                <span class="item-count">0 Live / 2</span>
            </div>
            <ul class="report-list">
                <li><a href="#" class="report-link disabled"><span class="report-name">VAT Output - Main A/c Report</span><span class="badge badge-soon">SOON</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">TAX Credit Note Print</span><span class="badge badge-soon">SOON</span></a></li>
            </ul>
        </div>

        <!-- Category 6: Finance & Accounts -->
        <div class="category-card" data-category="finance">
            <div class="card-header">
                <h2><span class="category-indicator cat-finance"></span>Finance &amp; Accounts</h2>
                <span class="item-count">0 Live / 2</span>
            </div>
            <ul class="report-list">
                <li><a href="#" class="report-link disabled"><span class="report-name">Bank Voucher Report</span><span class="badge badge-soon">SOON</span></a></li>
                <li><a href="#" class="report-link disabled"><span class="report-name">Employee Records</span><span class="badge badge-soon">SOON</span></a></li>
            </ul>
        </div>
    </div>
</main>

<footer class="footer">
    <div class="footer-left">
        <span>Falcon Chemicals (L.L.C.) &copy; 2026</span>
        <span>&bull;</span>
        <span>Server Port: 8080</span>
        <span>&bull;</span>
        <span>Screen: 18.5" Compatible (1366x768 &amp; 1080p)</span>
    </div>
    <div>
        Quick Search: <span class="shortcut-hint">Ctrl + K</span> or <span class="shortcut-hint">/</span>
    </div>
</footer>

<script>
function filterReports() {
    const query = document.getElementById('reportSearch').value.toLowerCase().trim();
    const categories = document.querySelectorAll('.category-card');
    
    categories.forEach(card => {
        let hasMatch = false;
        const items = card.querySelectorAll('.report-list li');
        
        items.forEach(li => {
            const text = li.innerText.toLowerCase();
            if (query === '' || text.includes(query)) {
                li.style.display = '';
                hasMatch = true;
            } else {
                li.style.display = 'none';
            }
        });

        card.style.display = hasMatch ? '' : 'none';
    });
}

document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey && e.key.toLowerCase() === 'k') || (e.key === '/' && document.activeElement.tagName !== 'INPUT')) {
        e.preventDefault();
        const searchInput = document.getElementById('reportSearch');
        if (searchInput) {
            searchInput.focus();
            searchInput.select();
        }
    }
});
</script>

</body>
</html>
`;

export const FLASK_MAIN_PY_CODE = `import os
import sqlite3
from functools import wraps
from flask import Flask, render_template, request, redirect, url_for, session, jsonify, abort

# Configure static and template folders
app = Flask(__name__,
            static_folder='templates/static',
            static_url_path='/static',
            template_folder='templates')

app.secret_key = os.environ.get('SECRET_KEY', 'falcon_erp_secure_key_2026_rbac')

# -------------------------------------------------------------
# 1. DATABASE & RBAC INITIALIZATION (SQLite / Oracle compatible)
# -------------------------------------------------------------
DB_PATH = 'falcon_rbac.db'

def init_db():
    """Initializes user accounts and report permission matrix table"""
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    
    # Users table
    cur.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            full_name TEXT NOT NULL,
            role TEXT NOT NULL,
            department TEXT NOT NULL,
            password TEXT NOT NULL,
            allowed_reports TEXT NOT NULL DEFAULT '*',
            is_active INTEGER NOT NULL DEFAULT 1
        )
    ''')
    
    # Seed default initial roles if empty
    cur.execute("SELECT COUNT(*) FROM users")
    if cur.fetchone()[0] == 0:
        cur.executemany('''
            INSERT INTO users (username, full_name, role, department, password, allowed_reports, is_active)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', [
            ('admin', 'System Administrator', 'admin', 'IT & Management', 'admin', '*', 1),
            ('praveen', 'Praveen (Executive Admin)', 'admin', 'Executive Administration', 'admin', '*', 1),
            ('sales_user', 'Sales Executive', 'sales', 'Sales & Marketing', 'user123', 'div-sales,dispatch-plan,cust-supp,inv-summary,order-status,sales-rep-perf', 1),
            ('prod_mgr', 'Production Lead', 'production', 'Plant & Formulations', 'user123', 'formulation-costing,batch-prod-order,bom-master,batch-status-log,qc-lab-cert', 1),
            ('accounts_exec', 'Accounts Lead', 'accounts', 'Finance & Accounts', 'user123', 'div-sales,gst-tax-reg,ar-aging,raw-mat-valuation,trial-balance-rep', 1),
            ('warehouse_sup', 'Logistics Lead', 'logistics', 'Warehouse & Shipping', 'user123', 'dispatch-plan,raw-mat-valuation,bin-card,min-stock-alert', 1)
        ])
        conn.commit()
    conn.close()

init_db()

# -------------------------------------------------------------
# 2. RBAC SECURITY DECORATORS
# -------------------------------------------------------------
def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return redirect(url_for('login', next=request.url))
        return f(*args, **kwargs)
    return decorated_function

def check_permission(report_id):
    """Enforces that only users with granted permissions can open the report"""
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            if 'user_id' not in session:
                return redirect(url_for('login'))
            
            user_role = session.get('role')
            allowed_reports = session.get('allowed_reports', '')
            
            # Admins have full access to everything
            if user_role == 'admin' or allowed_reports == '*':
                return f(*args, **kwargs)
            
            # Check if this specific report ID is assigned to user
            allowed_list = [r.strip() for r in allowed_reports.split(',') if r.strip()]
            if report_id in allowed_list:
                return f(*args, **kwargs)
            
            # Unauthorized access response
            return render_template("error_403.html", 
                                   message=f"Access Denied: Report '{report_id}' is not assigned to your account. Contact System Administrator.",
                                   user=session.get('full_name')), 403
        return decorated_function
    return decorator

# -------------------------------------------------------------
# 3. AUTHENTICATION & LOGIN ROUTES
# -------------------------------------------------------------
@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form.get("username", "").strip().lower()
        password = request.form.get("password", "").strip()
        
        conn = sqlite3.connect(DB_PATH)
        cur = conn.cursor()
        cur.execute("SELECT id, username, full_name, role, department, password, allowed_reports, is_active FROM users WHERE username = ?", (username,))
        user = cur.fetchone()
        conn.close()
        
        if user and user[5] == password:
            if not user[7]:
                return render_template("login.html", error="Your account has been deactivated by Admin.")
            
            session['user_id'] = user[0]
            session['username'] = user[1]
            session['full_name'] = user[2]
            session['role'] = user[3]
            session['department'] = user[4]
            session['allowed_reports'] = user[6]
            return redirect(url_for('index'))
        else:
            return render_template("login.html", error="Invalid credentials. For testing, use admin / admin.")
            
    return render_template("login.html")

@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for('login'))

# -------------------------------------------------------------
# 4. REGISTER REPORT BLUEPRINTS (With RBAC Guards)
# -------------------------------------------------------------
from sales_report import sales_bp
from dispatch_report import dispatch_bp
from formulation_costing import formulation_bp
from pending_so_report import pending_so_bp
from sales_return_report import sales_return_bp
from salesman_sales_report import salesman_sales_bp
from sales_analytics_report import sales_analytics_bp
from stock_adjustment import stock_adj_bp
from customer_supplier import cust_supp_bp

app.register_blueprint(sales_bp)
app.register_blueprint(dispatch_bp)
app.register_blueprint(formulation_bp)
app.register_blueprint(pending_so_bp)
app.register_blueprint(sales_return_bp)
app.register_blueprint(salesman_sales_bp)
app.register_blueprint(sales_analytics_bp)
app.register_blueprint(stock_adj_bp)
app.register_blueprint(cust_supp_bp)

# -------------------------------------------------------------
# 5. MAIN PORTAL & RBAC ADMIN API
# -------------------------------------------------------------
@app.route("/")
@login_required
def index():
    return render_template("menu.html", 
                           current_user={
                               'username': session.get('username'),
                               'full_name': session.get('full_name'),
                               'role': session.get('role'),
                               'department': session.get('department'),
                               'allowed_reports': session.get('allowed_reports')
                           })

# Admin-only RBAC user update endpoint
@app.route("/api/admin/update_permissions", methods=["POST"])
@login_required
def update_user_permissions():
    if session.get('role') != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403
    
    data = request.json
    target_user_id = data.get('user_id')
    new_allowed = data.get('allowed_reports') # e.g. "div-sales,dispatch-plan" or "*"
    
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute("UPDATE users SET allowed_reports = ? WHERE id = ?", (new_allowed, target_user_id))
    conn.commit()
    conn.close()
    return jsonify({'status': 'success', 'message': 'Permissions updated successfully'})

# -------------------------------------------------------------
# 6. RUN ON PORT 8080 (Matches Oracle LAN Setup)
# -------------------------------------------------------------
if __name__ == "__main__":
    # Binds to 0.0.0.0 on port 8080 for LAN access at 192.168.100.202:8080
    app.run(host="0.0.0.0", port=8080, debug=False)
`;

