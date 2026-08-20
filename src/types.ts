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
