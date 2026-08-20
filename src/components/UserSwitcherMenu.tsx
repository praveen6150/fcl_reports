import React, { useState, useRef, useEffect } from 'react';
import { 
  User, 
  ShieldCheck, 
  LogOut, 
  ChevronDown, 
  Sliders, 
  Check, 
  UserCheck,
  Building2,
  Lock
} from 'lucide-react';
import { UserAccount } from '../types';

interface UserSwitcherMenuProps {
  currentUser: UserAccount | null;
  users: UserAccount[];
  onSwitchUser: (user: UserAccount) => void;
  onLogout: () => void;
  onOpenAdminPortal: () => void;
  onOpenLoginModal: () => void;
}

export function UserSwitcherMenu({
  currentUser,
  users,
  onSwitchUser,
  onLogout,
  onOpenAdminPortal,
  onOpenLoginModal,
}: UserSwitcherMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!currentUser) {
    return (
      <button
        type="button"
        onClick={onOpenLoginModal}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs transition-colors"
      >
        <User className="w-3.5 h-3.5" />
        <span>Sign In</span>
      </button>
    );
  }

  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 hover:border-slate-600 text-white text-xs font-medium transition-all cursor-pointer group"
      >
        <div className={`w-5 h-5 rounded-full ${currentUser.avatarColor || 'bg-blue-600'} text-white flex items-center justify-center font-bold text-[10px]`}>
          {currentUser.username.substring(0, 2).toUpperCase()}
        </div>
        
        <div className="text-left hidden sm:block">
          <div className="text-[11px] font-bold text-slate-100 flex items-center gap-1 leading-tight">
            <span>{currentUser.fullName.split(' ')[0]}</span>
            {isAdmin && <span className="text-[10px] text-amber-400">👑</span>}
          </div>
          <div className="text-[9px] text-slate-400 uppercase font-mono leading-tight">
            {currentUser.role}
          </div>
        </div>

        <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-transform" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden z-50 text-slate-900 animate-fadeIn">
          {/* Current User Card Header */}
          <div className="p-3 bg-slate-50 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-full ${currentUser.avatarColor || 'bg-blue-600'} text-white flex items-center justify-center font-bold text-xs shadow-xs`}>
                {currentUser.username.substring(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold text-xs text-slate-900 truncate">
                  {currentUser.fullName}
                </div>
                <div className="text-[10px] text-slate-500 font-mono truncate">
                  @{currentUser.username} &bull; {currentUser.department}
                </div>
              </div>
            </div>
            
            <div className="mt-2 flex items-center justify-between">
              <span className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase ${
                isAdmin ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                Role: {currentUser.role}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                {isAdmin ? 'All Reports' : `${Array.isArray(currentUser.allowedReportIds) ? currentUser.allowedReportIds.length : 0} Reports`}
              </span>
            </div>
          </div>

          {/* Admin Control Portal Link (if admin) */}
          {isAdmin && (
            <div className="p-1 border-b border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenAdminPortal();
                }}
                className="w-full px-3 py-2 text-left text-xs font-bold text-blue-700 hover:bg-blue-50 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Sliders className="w-4 h-4 text-blue-600" />
                <span>Open RBAC Admin Portal</span>
              </button>
            </div>
          )}

          {/* Quick Switch User Option */}
          <div className="p-2 border-b border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-1">
              Quick Switch Role
            </div>
            <div className="space-y-0.5 max-h-40 overflow-y-auto">
              {users.map((u) => {
                const isSelected = u.id === currentUser.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      onSwitchUser(u);
                      setIsOpen(false);
                    }}
                    className={`w-full px-2 py-1.5 rounded-md text-left text-xs flex items-center justify-between transition-colors ${
                      isSelected
                        ? 'bg-blue-50 text-blue-700 font-bold'
                        : 'hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-1.5 h-1.5 rounded-full ${u.role === 'admin' ? 'bg-blue-600' : 'bg-emerald-500'}`}></span>
                      <span className="truncate">{u.fullName.split(' ')[0]} ({u.role})</span>
                    </div>
                    {isSelected && <Check className="w-3 h-3 text-blue-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Logout / Switch */}
          <div className="p-1">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onLogout();
              }}
              className="w-full px-3 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2 transition-colors font-semibold"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
