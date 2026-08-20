import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  UserPlus, 
  Key, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Search, 
  Filter, 
  Lock, 
  Unlock, 
  Layers, 
  Sliders, 
  FileText, 
  Activity, 
  Save, 
  RefreshCw, 
  Plus, 
  AlertCircle, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Server,
  Globe,
  Radio
} from 'lucide-react';
import { UserAccount, CategoryGroup, ReportItem, AuditLogItem, UserRole } from '../types';
import { addAuditLog, saveStoredUsers } from '../data/authData';
import { resolveReportUrl } from '../utils/serverConfig';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  users: UserAccount[];
  setUsers: React.Dispatch<React.SetStateAction<UserAccount[]>>;
  currentUser: UserAccount;
  categories: CategoryGroup[];
  serverUrl: string;
  setServerUrl: (url: string) => void;
  auditLogs: AuditLogItem[];
  customRoutes: Record<string, string>;
  setCustomRoutes: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

export function AdminPortal({
  isOpen,
  onClose,
  users,
  setUsers,
  currentUser,
  categories,
  serverUrl,
  setServerUrl,
  auditLogs,
  customRoutes,
  setCustomRoutes,
}: AdminPortalProps) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'users' | 'permissions' | 'routes' | 'logs'>('users');
  const [searchUser, setSearchUser] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserAccount | null>(users[0] || null);

  // Edit / Add User State
  const [isEditingUser, setIsEditingUser] = useState(false);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [userFormData, setUserFormData] = useState<Partial<UserAccount>>({});
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  // Route edit state
  const [editingRouteId, setEditingRouteId] = useState<string | null>(null);
  const [tempRouteVal, setTempRouteVal] = useState('');
  const [routeSearchQuery, setRouteSearchQuery] = useState('');

  const allReports: ReportItem[] = categories.flatMap((c) => c.reports);

  // User Filter
  const filteredUsers = users.filter(
    (u) =>
      u.username.toLowerCase().includes(searchUser.toLowerCase()) ||
      u.fullName.toLowerCase().includes(searchUser.toLowerCase()) ||
      u.department.toLowerCase().includes(searchUser.toLowerCase()) ||
      u.role.toLowerCase().includes(searchUser.toLowerCase())
  );

  // Open add user form
  const handleOpenAddUser = () => {
    setUserFormData({
      id: `user-${Date.now()}`,
      username: '',
      fullName: '',
      role: 'sales',
      department: 'Sales & Marketing',
      email: '',
      password: 'user123',
      allowedReportIds: [],
      active: true,
      avatarColor: 'bg-blue-600',
    });
    setIsAddingUser(true);
    setIsEditingUser(false);
  };

  // Open edit user form
  const handleOpenEditUser = (user: UserAccount) => {
    setUserFormData({ ...user });
    setSelectedUser(user);
    setIsEditingUser(true);
    setIsAddingUser(false);
  };

  // Save new user
  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userFormData.username || !userFormData.fullName) return;

    if (isAddingUser) {
      const newUser: UserAccount = {
        id: userFormData.id || `user-${Date.now()}`,
        username: userFormData.username.trim().toLowerCase(),
        fullName: userFormData.fullName.trim(),
        role: (userFormData.role as UserRole) || 'custom',
        department: userFormData.department || 'General Operations',
        email: userFormData.email || `${userFormData.username}@falconchemicals.ae`,
        password: userFormData.password || 'user123',
        allowedReportIds: userFormData.role === 'admin' ? '*' : userFormData.allowedReportIds || [],
        active: userFormData.active ?? true,
        avatarColor: userFormData.avatarColor || 'bg-blue-600',
        createdAt: new Date().toISOString().split('T')[0],
      };

      const updated = [...users, newUser];
      setUsers(updated);
      saveStoredUsers(updated);
      setSelectedUser(newUser);
      addAuditLog({
        username: currentUser.username,
        action: 'CREATE_USER',
        details: `Created new user account "${newUser.username}" with role ${newUser.role.toUpperCase()}`,
        type: 'permission',
      });
      setSaveSuccessMsg(`User ${newUser.username} created successfully!`);
    } else if (isEditingUser && userFormData.id) {
      const updated = users.map((u) => {
        if (u.id === userFormData.id) {
          return {
            ...u,
            ...userFormData,
            username: userFormData.username?.trim().toLowerCase() || u.username,
            fullName: userFormData.fullName?.trim() || u.fullName,
          } as UserAccount;
        }
        return u;
      });
      setUsers(updated);
      saveStoredUsers(updated);
      const updatedCur = updated.find((u) => u.id === userFormData.id) || null;
      setSelectedUser(updatedCur);
      addAuditLog({
        username: currentUser.username,
        action: 'UPDATE_USER',
        details: `Updated profile & roles for "${userFormData.username}"`,
        type: 'permission',
      });
      setSaveSuccessMsg(`User ${userFormData.username} updated!`);
    }

    setIsAddingUser(false);
    setIsEditingUser(false);
    setTimeout(() => setSaveSuccessMsg(''), 3000);
  };

  // Toggle report permission for selected user
  const handleToggleReportPermission = (reportId: string) => {
    if (!selectedUser) return;
    if (selectedUser.role === 'admin') return; // Admins have unrestricted access

    let currentAllowed = Array.isArray(selectedUser.allowedReportIds)
      ? [...selectedUser.allowedReportIds]
      : [];

    if (currentAllowed.includes(reportId)) {
      currentAllowed = currentAllowed.filter((id) => id !== reportId);
    } else {
      currentAllowed.push(reportId);
    }

    const updatedUser: UserAccount = {
      ...selectedUser,
      allowedReportIds: currentAllowed,
    };

    const updatedList = users.map((u) => (u.id === selectedUser.id ? updatedUser : u));
    setUsers(updatedList);
    saveStoredUsers(updatedList);
    setSelectedUser(updatedUser);

    addAuditLog({
      username: currentUser.username,
      action: 'PERMISSION_TOGGLE',
      details: `Modified report permission (${reportId}) for ${selectedUser.username}`,
      type: 'permission',
    });
  };

  // Bulk category permission toggle
  const handleToggleCategoryPermissions = (category: CategoryGroup, grantAll: boolean) => {
    if (!selectedUser || selectedUser.role === 'admin') return;
    const catReportIds = category.reports.map((r) => r.id);
    let currentAllowed = Array.isArray(selectedUser.allowedReportIds)
      ? [...selectedUser.allowedReportIds]
      : [];

    if (grantAll) {
      // Add all missing
      catReportIds.forEach((id) => {
        if (!currentAllowed.includes(id)) currentAllowed.push(id);
      });
    } else {
      // Remove all
      currentAllowed = currentAllowed.filter((id) => !catReportIds.includes(id));
    }

    const updatedUser: UserAccount = {
      ...selectedUser,
      allowedReportIds: currentAllowed,
    };

    const updatedList = users.map((u) => (u.id === selectedUser.id ? updatedUser : u));
    setUsers(updatedList);
    saveStoredUsers(updatedList);
    setSelectedUser(updatedUser);
  };

  // Preset Role Apply
  const handleApplyRolePreset = (presetRole: UserRole) => {
    if (!selectedUser) return;

    let newAllowed: string[] | '*' = [];
    if (presetRole === 'admin') {
      newAllowed = '*';
    } else if (presetRole === 'sales') {
      newAllowed = ['div-sales', 'dispatch-plan', 'cust-supp', 'inv-summary', 'order-status', 'sales-rep-perf', 'credit-limit-mon'];
    } else if (presetRole === 'production') {
      newAllowed = ['formulation-costing', 'batch-prod-order', 'bom-master', 'batch-status-log', 'qc-lab-cert', 'raw-mat-valuation'];
    } else if (presetRole === 'accounts') {
      newAllowed = ['div-sales', 'gst-tax-reg', 'ar-aging', 'raw-mat-valuation', 'trial-balance-rep', 'cust-supp'];
    } else if (presetRole === 'logistics') {
      newAllowed = ['dispatch-plan', 'raw-mat-valuation', 'bin-card', 'min-stock-alert', 'lot-tracking'];
    }

    const updatedUser: UserAccount = {
      ...selectedUser,
      role: presetRole,
      allowedReportIds: newAllowed,
    };

    const updatedList = users.map((u) => (u.id === selectedUser.id ? updatedUser : u));
    setUsers(updatedList);
    saveStoredUsers(updatedList);
    setSelectedUser(updatedUser);

    addAuditLog({
      username: currentUser.username,
      action: 'PRESET_APPLIED',
      details: `Applied "${presetRole.toUpperCase()}" role preset to ${selectedUser.username}`,
      type: 'permission',
    });
    setSaveSuccessMsg(`Applied ${presetRole.toUpperCase()} permissions!`);
    setTimeout(() => setSaveSuccessMsg(''), 3000);
  };

  // Delete User
  const handleDeleteUser = (userId: string) => {
    if (userId === 'user-admin' || userId === 'user-praveen') {
      alert('Primary administrator accounts cannot be deleted.');
      return;
    }
    if (confirm('Are you sure you want to delete this user?')) {
      const updated = users.filter((u) => u.id !== userId);
      setUsers(updated);
      saveStoredUsers(updated);
      setSelectedUser(updated[0] || null);
      addAuditLog({
        username: currentUser.username,
        action: 'DELETE_USER',
        details: `Deleted user ID ${userId}`,
        type: 'permission',
      });
    }
  };

  // Custom route updater
  const handleSaveRoute = (reportId: string) => {
    const updated = { ...customRoutes, [reportId]: tempRouteVal.trim() };
    setCustomRoutes(updated);
    localStorage.setItem('falcon_custom_report_routes_v2', JSON.stringify(updated));
    setEditingRouteId(null);
    addAuditLog({
      username: currentUser.username,
      action: 'ROUTE_OVERRIDE',
      details: `Updated endpoint route for report ${reportId} to "${tempRouteVal}"`,
      type: 'system',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-6xl max-h-[92vh] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col text-slate-900">
        
        {/* Modal Top Header */}
        <div className="px-6 py-4 bg-[#0F172A] border-b border-slate-800 flex items-center justify-between text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold tracking-tight">
                  Falcon RBAC &amp; Administrator Management Suite
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  ADMIN PORTAL
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Role-Based Access Control, User Permissions Matrix &amp; Oracle 11g Route Mapping
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Strip */}
        <div className="px-6 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0 overflow-x-auto">
          <div className="flex items-center gap-2 py-2">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'users'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>User Accounts ({users.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('permissions')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'permissions'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Permission Matrix (RBAC)</span>
            </button>

            <button
              onClick={() => setActiveTab('routes')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'routes'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Server className="w-4 h-4" />
              <span>Oracle Routes &amp; Endpoints</span>
            </button>

            <button
              onClick={() => setActiveTab('logs')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                activeTab === 'logs'
                  ? 'bg-white text-blue-700 shadow-xs border border-slate-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Audit Logs</span>
            </button>
          </div>

          {saveSuccessMsg && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-md animate-fadeIn">
              <Check className="w-3.5 h-3.5" />
              <span>{saveSuccessMsg}</span>
            </div>
          )}
        </div>

        {/* Modal Main Workspace */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          
          {/* TAB 1: USERS MANAGEMENT */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchUser}
                    onChange={(e) => setSearchUser(e.target.value)}
                    placeholder="Search by username, employee name, or department..."
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleOpenAddUser}
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create New User</span>
                </button>
              </div>

              {/* Users Table */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-4">User / Employee</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Department</th>
                        <th className="py-3 px-4 text-center">Permitted Reports</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Last Active</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                      {filteredUsers.map((user) => {
                        const permittedCount =
                          user.role === 'admin' || user.allowedReportIds === '*'
                            ? allReports.length
                            : Array.isArray(user.allowedReportIds)
                            ? user.allowedReportIds.length
                            : 0;

                        return (
                          <tr key={user.id} className="hover:bg-blue-50/40 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2.5">
                                <div className={`w-8 h-8 rounded-full ${user.avatarColor || 'bg-blue-600'} text-white flex items-center justify-center font-bold text-xs shadow-xs`}>
                                  {user.username.substring(0, 2).toUpperCase()}
                                </div>
                                <div>
                                  <div className="font-bold text-slate-900">{user.fullName}</div>
                                  <div className="text-[11px] font-mono text-slate-500">@{user.username}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold font-mono uppercase ${
                                user.role === 'admin'
                                  ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                  : user.role === 'sales'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : user.role === 'production'
                                  ? 'bg-amber-100 text-amber-800'
                                  : user.role === 'accounts'
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-slate-100 text-slate-700'
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-600">{user.department}</td>
                            <td className="py-3 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                                user.role === 'admin'
                                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                  : 'bg-slate-100 text-slate-800'
                              }`}>
                                {user.role === 'admin' ? 'ALL 45+ (FULL)' : `${permittedCount} of ${allReports.length}`}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                user.active
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : 'bg-rose-100 text-rose-700'
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${user.active ? 'bg-emerald-600' : 'bg-rose-600'}`}></span>
                                {user.active ? 'Active' : 'Disabled'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">
                              {user.lastLogin || 'Never'}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedUser(user);
                                    setActiveTab('permissions');
                                  }}
                                  title="Configure Granular RBAC Permissions"
                                  className="p-1.5 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold transition-colors flex items-center gap-1 text-[11px]"
                                >
                                  <Sliders className="w-3.5 h-3.5" />
                                  <span>RBAC</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenEditUser(user)}
                                  className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                                  title="Edit User Details"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                {user.id !== 'user-admin' && user.id !== 'user-praveen' && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteUser(user.id)}
                                    className="p-1.5 rounded-md text-rose-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                                    title="Delete User"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: GRANULAR PERMISSION MATRIX (RBAC) */}
          {activeTab === 'permissions' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              
              {/* Left Column: User Selection Sidebar */}
              <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    Select Target User
                  </h3>
                  <span className="text-[11px] text-slate-500">{users.length} Users</span>
                </div>

                <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
                  {users.map((u) => {
                    const isSelected = selectedUser?.id === u.id;
                    const permCount =
                      u.role === 'admin' || u.allowedReportIds === '*'
                        ? allReports.length
                        : Array.isArray(u.allowedReportIds)
                        ? u.allowedReportIds.length
                        : 0;

                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setSelectedUser(u)}
                        className={`w-full p-2.5 rounded-lg text-left transition-all flex items-center justify-between border ${
                          isSelected
                            ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-500/20 text-slate-900'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-7 h-7 rounded-full ${u.avatarColor || 'bg-blue-600'} text-white flex items-center justify-center font-bold text-xs shrink-0`}>
                            {u.username.substring(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-xs truncate text-slate-900">{u.fullName}</div>
                            <div className="text-[10px] text-slate-500 font-mono truncate">
                              @{u.username} &bull; {u.role}
                            </div>
                          </div>
                        </div>

                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold shrink-0 ${
                          isSelected ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {u.role === 'admin' ? 'ALL' : `${permCount} reps`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Presets for Selected User */}
                {selectedUser && (
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
                      Apply Role Preset to @{selectedUser.username}:
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleApplyRolePreset('sales')}
                        className="px-2 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-md text-[11px] font-bold border border-emerald-200 text-left transition-colors"
                      >
                        📊 Sales Preset
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyRolePreset('production')}
                        className="px-2 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-md text-[11px] font-bold border border-amber-200 text-left transition-colors"
                      >
                        🏭 Production Preset
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyRolePreset('accounts')}
                        className="px-2 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-800 rounded-md text-[11px] font-bold border border-purple-200 text-left transition-colors"
                      >
                        💰 Accounts Preset
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyRolePreset('admin')}
                        className="px-2 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-md text-[11px] font-bold border border-blue-200 text-left transition-colors"
                      >
                        👑 Grant All (Admin)
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Detailed Checkbox Matrix */}
              <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-5">
                {selectedUser ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-slate-900">
                            Permissions Matrix for {selectedUser.fullName}
                          </h3>
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10.5px] font-mono font-bold rounded-full">
                            @{selectedUser.username}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {selectedUser.role === 'admin'
                            ? '👑 Administrator role has full unrestricted access to all 45+ reports.'
                            : 'Check or uncheck individual reports below to grant or revoke access.'}
                        </p>
                      </div>

                      {selectedUser.role !== 'admin' && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const allIds = allReports.map((r) => r.id);
                              const updated = users.map((u) =>
                                u.id === selectedUser.id ? { ...u, allowedReportIds: allIds } : u
                              );
                              setUsers(updated);
                              saveStoredUsers(updated);
                              setSelectedUser({ ...selectedUser, allowedReportIds: allIds });
                            }}
                            className="px-2.5 py-1 text-[11px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors"
                          >
                            Check All
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = users.map((u) =>
                                u.id === selectedUser.id ? { ...u, allowedReportIds: [] } : u
                              );
                              setUsers(updated);
                              saveStoredUsers(updated);
                              setSelectedUser({ ...selectedUser, allowedReportIds: [] });
                            }}
                            className="px-2.5 py-1 text-[11px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors"
                          >
                            Clear All
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Department by Department Checkbox Cards */}
                    <div className="space-y-4 max-h-[550px] overflow-y-auto pr-1">
                      {categories.map((category) => {
                        const isAllCatGranted = category.reports.every((r) =>
                          selectedUser.role === 'admin' ||
                          (Array.isArray(selectedUser.allowedReportIds) &&
                            selectedUser.allowedReportIds.includes(r.id))
                        );

                        return (
                          <div
                            key={category.id}
                            className="rounded-xl border border-slate-200 bg-slate-50/50 overflow-hidden"
                          >
                            {/* Department Header */}
                            <div className="px-4 py-2.5 bg-slate-100/90 border-b border-slate-200 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-xs text-slate-900">
                                  {category.name}
                                </span>
                                <span className="text-[11px] font-mono text-slate-500">
                                  ({category.reports.length} reports)
                                </span>
                              </div>

                              {selectedUser.role !== 'admin' && (
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleCategoryPermissions(category, !isAllCatGranted)}
                                    className="text-[11px] font-bold text-blue-600 hover:text-blue-800"
                                  >
                                    {isAllCatGranted ? 'Deselect Category' : 'Select All in Category'}
                                  </button>
                                </div>
                              )}
                            </div>

                            {/* Reports List */}
                            <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white">
                              {category.reports.map((report) => {
                                const hasAccess =
                                  selectedUser.role === 'admin' ||
                                  (Array.isArray(selectedUser.allowedReportIds) &&
                                    selectedUser.allowedReportIds.includes(report.id));

                                return (
                                  <label
                                    key={report.id}
                                    className={`p-2 rounded-lg border text-xs flex items-start gap-2.5 cursor-pointer transition-all ${
                                      hasAccess
                                        ? 'bg-blue-50/60 border-blue-300 text-slate-900'
                                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                    }`}
                                  >
                                    <input
                                      type="checkbox"
                                      disabled={selectedUser.role === 'admin'}
                                      checked={hasAccess}
                                      onChange={() => handleToggleReportPermission(report.id)}
                                      className="mt-0.5 w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
                                    />
                                    <div className="min-w-0 flex-1">
                                      <div className="font-bold text-slate-900 truncate">
                                        {report.name}
                                      </div>
                                      <div className="text-[10px] font-mono text-slate-400 truncate">
                                        {customRoutes[report.id] || report.url}
                                      </div>
                                    </div>
                                    {report.status === 'live' && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1 shrink-0"></span>
                                    )}
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="py-12 text-center text-slate-400">
                    Select a user on the left to configure permissions.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: ORACLE ROUTES & ENDPOINTS CONFIGURATOR */}
          {activeTab === 'routes' && (
            <div className="space-y-4">
              {/* Server Host Bar */}
              <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Oracle 11g Backend Server Listener Address
                    </h3>
                    <p className="text-xs text-slate-500">
                      All live report requests are routed to this host. Notice port is <strong>8080</strong>.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={serverUrl}
                      onChange={(e) => {
                        setServerUrl(e.target.value);
                        localStorage.setItem('falcon_server_url', e.target.value);
                      }}
                      placeholder="http://192.168.100.202:8080"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono w-64 focus:bg-white focus:border-blue-600 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setServerUrl('http://192.168.100.202:8080');
                        localStorage.setItem('falcon_server_url', 'http://192.168.100.202:8080');
                      }}
                      className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700"
                    >
                      Reset to 8080
                    </button>
                  </div>
                </div>
              </div>

              {/* Routes Table */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="p-3.5 bg-slate-100/90 border-b border-slate-200 flex items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={routeSearchQuery}
                      onChange={(e) => setRouteSearchQuery(e.target.value)}
                      placeholder="Filter reports to inspect or change target URL route..."
                      className="w-full pl-9 pr-4 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium focus:border-blue-600 outline-none"
                    />
                  </div>
                  <span className="text-xs text-slate-500 font-mono">
                    {allReports.length} Registered Reports
                  </span>
                </div>

                <div className="max-h-[500px] overflow-y-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                        <th className="py-2.5 px-4">Report Name</th>
                        <th className="py-2.5 px-4">Department</th>
                        <th className="py-2.5 px-4">Configured Route</th>
                        <th className="py-2.5 px-4">Full Target URL</th>
                        <th className="py-2.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {allReports
                        .filter(
                          (r) =>
                            r.name.toLowerCase().includes(routeSearchQuery.toLowerCase()) ||
                            r.url.toLowerCase().includes(routeSearchQuery.toLowerCase()) ||
                            r.category.toLowerCase().includes(routeSearchQuery.toLowerCase())
                        )
                        .map((report) => {
                          const currentRoute = customRoutes[report.id] || report.url;
                          const fullUrl = resolveReportUrl(currentRoute, serverUrl);
                          const isEditing = editingRouteId === report.id;

                          return (
                            <tr key={report.id} className="hover:bg-slate-50">
                              <td className="py-2.5 px-4 font-bold text-slate-900">
                                {report.name}
                              </td>
                              <td className="py-2.5 px-4 text-slate-500">{report.category}</td>
                              <td className="py-2.5 px-4 font-mono text-blue-700">
                                {isEditing ? (
                                  <div className="flex items-center gap-1.5">
                                    <input
                                      type="text"
                                      value={tempRouteVal}
                                      onChange={(e) => setTempRouteVal(e.target.value)}
                                      className="px-2 py-1 border border-blue-500 rounded bg-white text-xs font-mono w-48 outline-none"
                                      autoFocus
                                    />
                                    <button
                                      onClick={() => handleSaveRoute(report.id)}
                                      className="p-1 bg-emerald-600 text-white rounded hover:bg-emerald-700"
                                    >
                                      <Check className="w-3 h-3" />
                                    </button>
                                    <button
                                      onClick={() => setEditingRouteId(null)}
                                      className="p-1 bg-slate-300 text-slate-700 rounded hover:bg-slate-400"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>
                                ) : (
                                  <span>{currentRoute}</span>
                                )}
                              </td>
                              <td className="py-2.5 px-4 font-mono text-slate-500 text-[11px] truncate max-w-xs">
                                {fullUrl}
                              </td>
                              <td className="py-2.5 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {!isEditing && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingRouteId(report.id);
                                        setTempRouteVal(currentRoute);
                                      }}
                                      className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px] transition-colors"
                                    >
                                      Edit Route
                                    </button>
                                  )}
                                  <a
                                    href={fullUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 rounded text-blue-600 hover:bg-blue-50 transition-colors"
                                    title="Test URL in new tab"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: AUDIT LOGS */}
          {activeTab === 'logs' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 bg-slate-100/90 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    System Security &amp; RBAC Access Trail
                  </h3>
                  <p className="text-xs text-slate-500">
                    Immutable log of user logins, role modifications, and report execution events
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-slate-500">
                  {auditLogs.length} Events Logged
                </span>
              </div>

              <div className="max-h-[500px] overflow-y-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-4">Timestamp</th>
                      <th className="py-2.5 px-4">User</th>
                      <th className="py-2.5 px-4">Event Type</th>
                      <th className="py-2.5 px-4">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 font-mono text-slate-500 text-[11px]">
                          {log.timestamp}
                        </td>
                        <td className="py-2.5 px-4 font-bold text-slate-900">
                          @{log.username}
                        </td>
                        <td className="py-2.5 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                            log.type === 'auth'
                              ? 'bg-blue-100 text-blue-800'
                              : log.type === 'permission'
                              ? 'bg-amber-100 text-amber-800'
                              : log.type === 'launch'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-800'
                          }`}>
                            {log.action}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 text-slate-700">{log.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Logged in as Admin: <strong>{currentUser.fullName}</strong></span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
          >
            Close Admin Suite
          </button>
        </div>

      </div>

      {/* Add / Edit User Modal */}
      {(isAddingUser || isEditingUser) && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-fadeIn">
            <div className="px-5 py-4 bg-[#0F172A] text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {isAddingUser ? 'Create New User Account' : `Edit User @${userFormData.username}`}
              </h3>
              <button
                onClick={() => {
                  setIsAddingUser(false);
                  setIsEditingUser(false);
                }}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Username (Login Handle)
                </label>
                <input
                  type="text"
                  required
                  value={userFormData.username || ''}
                  onChange={(e) => setUserFormData({ ...userFormData, username: e.target.value })}
                  placeholder="e.g. javed_sales"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono font-medium focus:bg-white focus:border-blue-600 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name / Employee Name
                </label>
                <input
                  type="text"
                  required
                  value={userFormData.fullName || ''}
                  onChange={(e) => setUserFormData({ ...userFormData, fullName: e.target.value })}
                  placeholder="e.g. Javed Iqbal"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:bg-white focus:border-blue-600 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Role Category
                  </label>
                  <select
                    value={userFormData.role || 'sales'}
                    onChange={(e) => setUserFormData({ ...userFormData, role: e.target.value as UserRole })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold focus:bg-white focus:border-blue-600 outline-none"
                  >
                    <option value="admin">👑 Admin (Full Access)</option>
                    <option value="sales">📊 Sales &amp; Marketing</option>
                    <option value="production">🏭 Plant &amp; Production</option>
                    <option value="accounts">💰 Accounts &amp; Finance</option>
                    <option value="logistics">🚚 Warehouse &amp; Logistics</option>
                    <option value="custom">⚙️ Custom Permissions</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    value={userFormData.department || ''}
                    onChange={(e) => setUserFormData({ ...userFormData, department: e.target.value })}
                    placeholder="e.g. Sales"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:bg-white focus:border-blue-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Password
                </label>
                <input
                  type="text"
                  value={userFormData.password || 'user123'}
                  onChange={(e) => setUserFormData({ ...userFormData, password: e.target.value })}
                  placeholder="Password"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono focus:bg-white focus:border-blue-600 outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="userActiveCheck"
                  checked={userFormData.active ?? true}
                  onChange={(e) => setUserFormData({ ...userFormData, active: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded border-slate-300"
                />
                <label htmlFor="userActiveCheck" className="font-semibold text-slate-800 cursor-pointer">
                  Account Active (Allowed to Login)
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingUser(false);
                    setIsEditingUser(false);
                  }}
                  className="px-3.5 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm"
                >
                  Save User Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
