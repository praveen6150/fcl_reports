export const DEFAULT_ORACLE_SERVER = 'http://192.168.100.202:8080';

export function getStoredServerUrl(): string {
  if (typeof window === 'undefined') return DEFAULT_ORACLE_SERVER;
  const stored = localStorage.getItem('falcon_server_url');
  if (stored === null) {
    // Default to port 8080 as required by user
    localStorage.setItem('falcon_server_url', DEFAULT_ORACLE_SERVER);
    return DEFAULT_ORACLE_SERVER;
  }
  return stored;
}

export function setStoredServerUrl(url: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('falcon_server_url', url.trim());
}

export function getStoredLaunchMode(): 'direct' | 'tab' | 'preview' {
  if (typeof window === 'undefined') return 'direct';
  return (localStorage.getItem('falcon_launch_mode') as 'direct' | 'tab' | 'preview') || 'direct';
}

export function setStoredLaunchMode(mode: 'direct' | 'tab' | 'preview'): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('falcon_launch_mode', mode);
}

export function resolveReportUrl(reportUrl: string, serverUrl?: string): string {
  if (!reportUrl || reportUrl === '#') return '#';
  
  const base = serverUrl !== undefined ? serverUrl : getStoredServerUrl();
  const cleanBase = base ? base.replace(/\/+$/, '') : '';
  const cleanPath = reportUrl.startsWith('/') ? reportUrl : `/${reportUrl}`;
  
  if (cleanBase) {
    return `${cleanBase}${cleanPath}`;
  }
  return cleanPath;
}

export function launchReport(
  reportUrl: string, 
  mode: 'direct' | 'tab' | 'preview' = 'direct',
  serverUrl?: string
): void {
  if (!reportUrl || reportUrl === '#') return;
  const fullUrl = resolveReportUrl(reportUrl, serverUrl);
  
  if (mode === 'tab') {
    window.open(fullUrl, '_blank', 'noopener,noreferrer');
  } else {
    // Direct navigation on current tab (standard ERP flow)
    window.location.href = fullUrl;
  }
}
