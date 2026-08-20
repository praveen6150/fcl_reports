import { UserAccount, AuditLogItem, ReportItem } from '../types';

export const INITIAL_USERS: UserAccount[] = [
  {
    id: 'user-admin',
    username: 'admin',
    fullName: 'System Administrator',
    role: 'admin',
    department: 'IT & Management',
    email: 'admin@falconchemicals.ae',
    password: 'admin',
    allowedReportIds: '*',
    active: true,
    avatarColor: 'bg-blue-600',
    lastLogin: '2026-08-20 09:45',
    createdAt: '2026-01-01',
  },
  {
    id: 'user-praveen',
    username: 'praveen',
    fullName: 'Praveen (Executive Admin)',
    role: 'admin',
    department: 'Executive Administration',
    email: 'praveen6150@gmail.com',
    password: 'admin',
    allowedReportIds: '*',
    active: true,
    avatarColor: 'bg-indigo-600',
    lastLogin: '2026-08-20 09:50',
    createdAt: '2026-01-05',
  },
  {
    id: 'user-sales',
    username: 'sales_user',
    fullName: 'Tariq Al-Mansoor',
    role: 'sales',
    department: 'Sales & Marketing',
    email: 'sales@falconchemicals.ae',
    password: 'user123',
    allowedReportIds: [
      'div-sales',
      'dispatch-plan',
      'cust-supp',
      'inv-summary',
      'order-status',
      'sales-rep-perf',
      'credit-limit-mon'
    ],
    active: true,
    avatarColor: 'bg-emerald-600',
    lastLogin: '2026-08-19 16:30',
    createdAt: '2026-02-10',
  },
  {
    id: 'user-production',
    username: 'prod_mgr',
    fullName: 'Sunil Kumar (Production Lead)',
    role: 'production',
    department: 'Plant & Formulations',
    email: 'production@falconchemicals.ae',
    password: 'user123',
    allowedReportIds: [
      'formulation-costing',
      'batch-prod-order',
      'bom-master',
      'batch-status-log',
      'qc-lab-cert',
      'raw-mat-valuation'
    ],
    active: true,
    avatarColor: 'bg-amber-600',
    lastLogin: '2026-08-20 08:15',
    createdAt: '2026-02-12',
  },
  {
    id: 'user-accounts',
    username: 'accounts_exec',
    fullName: 'Farhana Siddiqui',
    role: 'accounts',
    department: 'Finance & Accounts',
    email: 'accounts@falconchemicals.ae',
    password: 'user123',
    allowedReportIds: [
      'div-sales',
      'gst-tax-reg',
      'ar-aging',
      'raw-mat-valuation',
      'trial-balance-rep',
      'cust-supp'
    ],
    active: true,
    avatarColor: 'bg-purple-600',
    lastLogin: '2026-08-18 11:20',
    createdAt: '2026-02-15',
  },
  {
    id: 'user-warehouse',
    username: 'warehouse_sup',
    fullName: 'Rashid Khan (Logistics)',
    role: 'logistics',
    department: 'Warehouse & Shipping',
    email: 'warehouse@falconchemicals.ae',
    password: 'user123',
    allowedReportIds: [
      'dispatch-plan',
      'raw-mat-valuation',
      'bin-card',
      'min-stock-alert',
      'lot-tracking'
    ],
    active: true,
    avatarColor: 'bg-rose-600',
    lastLogin: '2026-08-20 07:45',
    createdAt: '2026-03-01',
  },
];

const INITIAL_LOGS: AuditLogItem[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-20 09:50:12',
    username: 'praveen',
    action: 'USER_LOGIN',
    details: 'Executive Admin logged in from 192.168.100.14',
    type: 'auth',
  },
  {
    id: 'log-2',
    timestamp: '2026-08-20 09:42:00',
    username: 'admin',
    action: 'RBAC_CONFIG',
    details: 'Assigned Sales & Marketing module access to Tariq Al-Mansoor (sales_user)',
    type: 'permission',
  },
  {
    id: 'log-3',
    timestamp: '2026-08-20 09:15:33',
    username: 'prod_mgr',
    action: 'REPORT_LAUNCH',
    details: 'Opened Live Formulation Costing (FSRV: /formulation-costing/)',
    type: 'launch',
  },
  {
    id: 'log-4',
    timestamp: '2026-08-20 08:30:10',
    username: 'system',
    action: 'SERVER_BIND',
    details: 'Oracle 11g Reports listener bound to http://192.168.100.202:8080',
    type: 'system',
  },
];

// LocalStorage Keys
const STORAGE_KEY_USERS = 'falcon_rbac_users_v2';
const STORAGE_KEY_CURRENT_USER = 'falcon_current_user_v2';
const STORAGE_KEY_LOGS = 'falcon_audit_logs_v2';
const STORAGE_KEY_CUSTOM_ROUTES = 'falcon_custom_report_routes_v2';

export function getStoredUsers(): UserAccount[] {
  if (typeof window === 'undefined') return INITIAL_USERS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(INITIAL_USERS));
      return INITIAL_USERS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_USERS;
  }
}

export function saveStoredUsers(users: UserAccount[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
}

export function getCurrentUser(): UserAccount | null {
  if (typeof window === 'undefined') return INITIAL_USERS[0];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
    if (!raw) {
      // Default to admin for initial load
      localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(INITIAL_USERS[0]));
      return INITIAL_USERS[0];
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_USERS[0];
  }
}

export function setCurrentUser(user: UserAccount | null): void {
  if (typeof window === 'undefined') return;
  if (!user) {
    localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
  } else {
    localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(user));
  }
}

export function getStoredAuditLogs(): AuditLogItem[] {
  if (typeof window === 'undefined') return INITIAL_LOGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LOGS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(INITIAL_LOGS));
      return INITIAL_LOGS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_LOGS;
  }
}

export function addAuditLog(item: Omit<AuditLogItem, 'id' | 'timestamp'>): void {
  if (typeof window === 'undefined') return;
  const logs = getStoredAuditLogs();
  const now = new Date();
  const dateStr = now.toISOString().replace('T', ' ').substring(0, 19);
  const newLog: AuditLogItem = {
    id: `log-${Date.now()}`,
    timestamp: dateStr,
    ...item,
  };
  const updated = [newLog, ...logs].slice(0, 100);
  localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(updated));
}

export function getCustomReportRoutes(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CUSTOM_ROUTES);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveCustomReportRoutes(routes: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_CUSTOM_ROUTES, JSON.stringify(routes));
}

export function hasReportAccess(user: UserAccount | null, reportId: string): boolean {
  if (!user) return false;
  if (!user.active) return false;
  if (user.role === 'admin' || user.allowedReportIds === '*') return true;
  return Array.isArray(user.allowedReportIds) && user.allowedReportIds.includes(reportId);
}
