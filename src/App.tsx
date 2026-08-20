import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { MetricsBar } from './components/MetricsBar';
import { CategoryCard } from './components/CategoryCard';
import { QuickLauncher } from './components/QuickLauncher';
import { ReportModal } from './components/ReportModal';
import { CodeExportModal } from './components/CodeExportModal';
import { ServerSettingsModal } from './components/ServerSettingsModal';
import { AdminPortal } from './components/AdminPortal';
import { LoginModal } from './components/LoginModal';
import { PORTAL_CATEGORIES } from './data/portalData';
import { 
  ReportItem, 
  ThemeMode, 
  ScreenFitMode, 
  CategoryGroup, 
  UserAccount, 
  AuditLogItem 
} from './types';
import { 
  getStoredServerUrl, 
  getStoredLaunchMode, 
  resolveReportUrl 
} from './utils/serverConfig';
import { 
  getStoredUsers, 
  saveStoredUsers, 
  getCurrentUser, 
  setCurrentUser, 
  getStoredAuditLogs, 
  addAuditLog, 
  getCustomReportRoutes, 
  saveCustomReportRoutes,
  hasReportAccess 
} from './data/authData';
import { 
  Building2, 
  Sparkles, 
  Monitor, 
  HelpCircle, 
  Clock, 
  Layers, 
  Terminal,
  ShieldCheck,
  Zap,
  Info,
  Server,
  ExternalLink,
  CheckCircle2,
  Lock,
  Sliders,
  UserCheck
} from 'lucide-react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'live' | 'soon'>('all');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [screenFit, setScreenFit] = useState<ScreenFitMode>('18.5-standard');
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);
  const [isCodeExportOpen, setIsCodeExportOpen] = useState(false);
  const [isServerSettingsOpen, setIsServerSettingsOpen] = useState(false);
  
  // RBAC Admin and Auth Modals
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Users & Auth State
  const [users, setUsers] = useState<UserAccount[]>(() => getStoredUsers());
  const [currentUser, setCurUser] = useState<UserAccount | null>(() => getCurrentUser());
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(() => getStoredAuditLogs());
  const [customRoutes, setCustomRoutes] = useState<Record<string, string>>(() => getCustomReportRoutes());

  // Server URL & Launch mode configuration
  const [serverUrl, setServerUrl] = useState<string>(() => getStoredServerUrl());
  const [launchMode, setLaunchMode] = useState<'direct' | 'tab' | 'preview'>(() => getStoredLaunchMode());

  // Save changes to current user
  const handleUserChange = (user: UserAccount | null) => {
    setCurUser(user);
    setCurrentUser(user);
    if (user) {
      addAuditLog({
        username: user.username,
        action: 'SWITCH_USER',
        details: `Active session switched to ${user.fullName} (${user.role.toUpperCase()})`,
        type: 'auth',
      });
      setAuditLogs(getStoredAuditLogs());
    }
  };

  const handleLogout = () => {
    if (currentUser) {
      addAuditLog({
        username: currentUser.username,
        action: 'USER_LOGOUT',
        details: `User ${currentUser.username} signed out`,
        type: 'auth',
      });
    }
    setCurUser(null);
    setCurrentUser(null);
    setIsLoginModalOpen(true);
  };

  // Favorites state persisted in localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('fcl_favorites');
      return saved ? JSON.parse(saved) : ['div-sales', 'daily-despatch', 'formulation-costing', 'cust-supp-master'];
    } catch {
      return ['div-sales', 'daily-despatch', 'formulation-costing', 'cust-supp-master'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('fcl_favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Central report selection and launch handler with RBAC permission check
  const handleSelectReport = (report: ReportItem, explicitAction?: 'live' | 'preview') => {
    // Permission check
    if (!hasReportAccess(currentUser, report.id)) {
      alert(`Access Restricted: You do not have administrator authorization to access "${report.name}". Please contact ${users.find(u => u.role === 'admin')?.fullName || 'System Administrator'}.`);
      return;
    }

    // Log report launch
    if (currentUser) {
      addAuditLog({
        username: currentUser.username,
        action: 'REPORT_LAUNCH',
        details: `Executed report "${report.name}" (${report.id}) via ${launchMode.toUpperCase()} mode`,
        type: 'launch',
      });
      setAuditLogs(getStoredAuditLogs());
    }

    // If preview is explicitly requested or launch mode is preview, open modal
    if (explicitAction === 'preview' || launchMode === 'preview') {
      setSelectedReport(report);
      return;
    }

    // Direct live Oracle route execution
    const targetRoute = customRoutes[report.id] || report.url;
    const fullUrl = resolveReportUrl(targetRoute, serverUrl);

    if (launchMode === 'tab') {
      window.open(fullUrl, '_blank');
    } else {
      // Direct navigation
      window.location.href = fullUrl;
    }
  };

  // Keyboard shortcut listener (Ctrl+K or /)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        if (searchInput) searchInput.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter categories and reports based on CURRENT USER'S RBAC PERMISSIONS + Search query + Dept + Status
  const userPermittedCategories = useMemo<CategoryGroup[]>(() => {
    return PORTAL_CATEGORIES.map((cat) => {
      // Filter reports within category by user permission
      const permittedReports = cat.reports.filter((r) => {
        return hasReportAccess(currentUser, r.id);
      });

      if (permittedReports.length === 0) return null;

      return {
        ...cat,
        reports: permittedReports,
      };
    }).filter((c): c is CategoryGroup => c !== null);
  }, [currentUser]);

  // Apply search and UI filters on top of permitted categories
  const filteredCategories = useMemo<CategoryGroup[]>(() => {
    const query = searchQuery.toLowerCase().trim();

    return userPermittedCategories.map((cat) => {
      // Category filter match
      if (selectedCategory !== 'all' && cat.id !== selectedCategory) {
        return null;
      }

      // Filter reports within category
      const matchingReports = cat.reports.filter((r) => {
        // Status filter
        if (statusFilter === 'live' && r.status !== 'live') return false;
        if (statusFilter === 'soon' && r.status !== 'soon') return false;

        // Search query filter
        if (!query) return true;
        return (
          r.name.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          (r.code && r.code.toLowerCase().includes(query)) ||
          r.tags.some((t) => t.toLowerCase().includes(query))
        );
      });

      if (matchingReports.length === 0) return null;

      return {
        ...cat,
        reports: matchingReports,
      };
    }).filter((c): c is CategoryGroup => c !== null);
  }, [userPermittedCategories, searchQuery, selectedCategory, statusFilter]);

  // Total and live stats for user's accessible scope
  const userAllReports = useMemo(() => {
    return userPermittedCategories.flatMap((c) => c.reports);
  }, [userPermittedCategories]);

  const userLiveReports = useMemo(() => {
    return userAllReports.filter((r) => r.status === 'live');
  }, [userAllReports]);

  const popularReports = useMemo(() => {
    return userAllReports.filter((r) => r.isPopular && r.status === 'live');
  }, [userAllReports]);

  const favoriteReportsList = useMemo(() => {
    return userAllReports.filter((r) => favorites.includes(r.id));
  }, [userAllReports, favorites]);

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Enterprise Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        theme={theme}
        setTheme={setTheme}
        screenFit={screenFit}
        setScreenFit={setScreenFit}
        onOpenCodeExport={() => setIsCodeExportOpen(true)}
        onOpenServerSettings={() => setIsServerSettingsOpen(true)}
        onOpenAdminPortal={() => setIsAdminPortalOpen(true)}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        currentUser={currentUser}
        users={users}
        onSwitchUser={handleUserChange}
        onLogout={handleLogout}
        serverUrl={serverUrl}
        launchMode={launchMode}
        liveCount={userLiveReports.length}
        totalCount={userAllReports.length}
      />

      {/* Main Container with 18.5" Display Fit Wrapper */}
      <main className="flex-1 w-full py-5 px-3 sm:px-6">
        <div
          className={`mx-auto transition-all duration-300 ${
            screenFit === '18.5-standard'
              ? 'max-w-[1366px]'
              : 'max-w-[1600px]'
          }`}
        >
          {/* Quick Launcher Strip for Top/Pinned Reports */}
          <QuickLauncher
            favoriteReports={favoriteReportsList}
            popularReports={popularReports}
            onSelectReport={handleSelectReport}
            serverUrl={serverUrl}
            launchMode={launchMode}
            customRoutes={customRoutes}
          />

          {/* Metrics & Filter Bar */}
          <MetricsBar
            totalModules={userAllReports.length}
            liveModules={userLiveReports.length}
            upcomingModules={userAllReports.length - userLiveReports.length}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            categories={userPermittedCategories.map((c) => ({ id: c.id, name: c.name }))}
            currentUser={currentUser}
            onOpenAdminPortal={() => setIsAdminPortalOpen(true)}
          />

          {/* Grid of Department Categories (Engineered for 3-columns on 18.5" desktop displays) */}
          {filteredCategories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
              {filteredCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onSelectReport={handleSelectReport}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  serverUrl={serverUrl}
                  launchMode={launchMode}
                  customRoutes={customRoutes}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 rounded-xl border border-dashed border-slate-300 bg-white shadow-sm">
              <Layers className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-slate-800">
                {userAllReports.length === 0 
                  ? 'No Reports Assigned to Your User Account' 
                  : 'No matching reports found'}
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                {userAllReports.length === 0
                  ? 'Your administrator has not assigned any active report permissions to this login handle. Sign in as Admin to assign permissions.'
                  : 'Try searching for a different keyword or resetting your category filter.'}
              </p>
              
              {userAllReports.length === 0 ? (
                <button
                  onClick={() => setIsAdminPortalOpen(true)}
                  className="mt-4 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white transition-colors flex items-center gap-1.5 mx-auto"
                >
                  <Sliders className="w-4 h-4" />
                  <span>Open Admin RBAC Matrix</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setStatusFilter('all');
                  }}
                  className="mt-4 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Modern High-End Executive Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-500">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-700">
              Falcon Chemicals (L.L.C.) &copy; 2026
            </span>
            <span className="text-slate-300">&bull;</span>
            <span className="font-mono text-slate-600">
              Oracle 11g Host: http://192.168.100.202:8080
            </span>
            <span className="text-slate-300">&bull;</span>
            <span className="hidden sm:inline-block text-slate-500">
              18.5" Screen Mode: {screenFit === '18.5-standard' ? 'Active (1366 × 768)' : 'Fluid Full Width'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {currentUser?.role === 'admin' && (
              <>
                <button
                  onClick={() => setIsAdminPortalOpen(true)}
                  className="text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 transition-colors"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Admin RBAC Control</span>
                </button>
                <span className="text-slate-300">&bull;</span>
              </>
            )}

            <button
              onClick={() => setIsServerSettingsOpen(true)}
              className="text-slate-600 hover:text-blue-600 font-medium flex items-center gap-1 transition-colors"
            >
              <Server className="w-3.5 h-3.5" />
              <span>Server Host (8080)</span>
            </button>
            <span className="text-slate-300">&bull;</span>
            <button
              onClick={() => setIsCodeExportOpen(true)}
              className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 transition-colors"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Flask RBAC Code</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Live Report Simulation Modal */}
      <ReportModal
        report={selectedReport}
        onClose={() => setSelectedReport(null)}
        serverUrl={serverUrl}
        customRoutes={customRoutes}
      />

      {/* Flask/Jinja2 Code Exporter Modal */}
      <CodeExportModal
        isOpen={isCodeExportOpen}
        onClose={() => setIsCodeExportOpen(false)}
      />

      {/* Live Server Host and Launch Mode Settings Modal */}
      <ServerSettingsModal
        isOpen={isServerSettingsOpen}
        onClose={() => setIsServerSettingsOpen(false)}
        serverUrl={serverUrl}
        setServerUrl={setServerUrl}
        launchMode={launchMode}
        setLaunchMode={setLaunchMode}
      />

      {/* Role-Based Access Control Admin Suite */}
      <AdminPortal
        isOpen={isAdminPortalOpen}
        onClose={() => setIsAdminPortalOpen(false)}
        users={users}
        setUsers={setUsers}
        currentUser={currentUser || users[0]}
        categories={PORTAL_CATEGORIES}
        serverUrl={serverUrl}
        setServerUrl={setServerUrl}
        auditLogs={auditLogs}
        customRoutes={customRoutes}
        setCustomRoutes={setCustomRoutes}
      />

      {/* Login Screen / Modal */}
      <LoginModal
        isOpen={isLoginModalOpen || currentUser === null}
        onClose={() => currentUser !== null && setIsLoginModalOpen(false)}
        users={users}
        onLoginSuccess={(user) => {
          handleUserChange(user);
          setIsLoginModalOpen(false);
        }}
        isEnforced={currentUser === null}
      />
    </div>
  );
}
