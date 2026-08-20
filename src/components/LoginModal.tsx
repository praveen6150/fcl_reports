import React, { useState } from 'react';
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Building2,
  AlertCircle,
  KeyRound,
  Users
} from 'lucide-react';
import { UserAccount } from '../types';
import { FalconLogo } from './FalconLogo';
import { addAuditLog } from '../data/authData';

interface LoginModalProps {
  isOpen: boolean;
  onClose?: () => void;
  users: UserAccount[];
  onLoginSuccess: (user: UserAccount) => void;
  isEnforced?: boolean; // If true, cannot close without logging in
}

export function LoginModal({
  isOpen,
  onClose,
  users,
  onLoginSuccess,
  isEnforced = false,
}: LoginModalProps) {
  if (!isOpen) return null;

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      const cleanUsername = username.trim().toLowerCase();
      const foundUser = users.find(
        (u) => u.username.toLowerCase() === cleanUsername
      );

      if (!foundUser) {
        setErrorMsg('Invalid username. Please check your credentials or select a quick test role below.');
        setIsLoading(false);
        return;
      }

      if (!foundUser.active) {
        setErrorMsg('This account has been deactivated by the System Administrator.');
        setIsLoading(false);
        return;
      }

      // Password validation (simple check for demo/erp)
      if (foundUser.password && password && foundUser.password !== password) {
        setErrorMsg('Incorrect password. For testing, default passwords are listed on quick login buttons.');
        setIsLoading(false);
        return;
      }

      // Successful login
      addAuditLog({
        username: foundUser.username,
        action: 'USER_LOGIN',
        details: `Successful login as ${foundUser.fullName} (${foundUser.role.toUpperCase()})`,
        type: 'auth',
      });

      setIsLoading(false);
      onLoginSuccess(foundUser);
      if (onClose) onClose();
    }, 250);
  };

  const handleQuickLogin = (user: UserAccount) => {
    setUsername(user.username);
    setPassword(user.password || 'admin');
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      addAuditLog({
        username: user.username,
        action: 'USER_LOGIN',
        details: `Quick login authenticated as ${user.fullName} (${user.role.toUpperCase()})`,
        type: 'auth',
      });
      setIsLoading(false);
      onLoginSuccess(user);
      if (onClose) onClose();
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden text-slate-900">
        
        {/* Top Header Branding */}
        <div className="px-6 pt-6 pb-5 bg-[#0F172A] text-white text-center relative">
          <div className="flex justify-center mb-3">
            <FalconLogo />
          </div>
          <h2 className="text-base font-bold tracking-tight">Falcon Chemicals (L.L.C.)</h2>
          <p className="text-xs text-slate-400 mt-0.5">Enterprise Oracle 11g Reporting Gateway &bull; FSRV</p>

          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-[11px] font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Role-Based Access Control Active</span>
          </div>
        </div>

        {/* Login Form Body */}
        <div className="p-6 space-y-4">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-rose-800 text-xs">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. admin or sales_user"
                  className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <span className="text-[10px] text-slate-400 font-mono">Default: admin / user123</span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <span>Authenticating with Oracle...</span>
              ) : (
                <>
                  <span>Sign In to Reports Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Role Switcher */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <Users className="w-3 h-3" /> Quick Switch Test Accounts:
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-1.5">
              {users.slice(0, 4).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => handleQuickLogin(u)}
                  className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 text-left transition-all group"
                >
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${u.role === 'admin' ? 'bg-blue-600' : 'bg-emerald-500'}`}></span>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-blue-700 truncate block">
                      {u.role === 'admin' ? '👑 ' + u.username : u.username}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 truncate mt-0.5">
                    {u.department}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Host: 192.168.100.202:8080</span>
          <span>Security: Session Cookies</span>
        </div>
      </div>
    </div>
  );
}
