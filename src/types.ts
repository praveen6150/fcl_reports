export type ReportStatus = 'live' | 'soon';

export interface ReportItem {
  id: string;
  name: string;
  url: string;
  status: ReportStatus;
  category: string;
  description: string;
  code?: string;
  iconName: string;
  tags: string[];
  isPopular?: boolean;
  divisionScope?: string;
}

export interface CategoryGroup {
  id: string;
  name: string;
  iconName: string;
  accentColor: string;
  badgeBg: string;
  reports: ReportItem[];
}

export type ThemeMode = 'dark' | 'light' | 'midnight';
export type ScreenFitMode = '18.5-standard' | 'fluid-wide' | 'compact-fit';
export type LaunchAction = 'direct' | 'preview' | 'tab';

export type UserRole = 'admin' | 'sales' | 'production' | 'accounts' | 'logistics' | 'custom';

export interface UserAccount {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
  department: string;
  email: string;
  password?: string;
  allowedReportIds: string[] | '*'; // '*' means unrestricted full access
  active: boolean;
  avatarColor: string;
  lastLogin?: string;
  createdAt?: string;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  username: string;
  action: string;
  details: string;
  type: 'auth' | 'permission' | 'launch' | 'system';
}
