import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Bell,
  LogOut,
  User,
  Shield,
  Sparkles,
  ChevronDown,
  Leaf
} from 'lucide-react';
import { UserRole } from '../../types';

interface HeaderProps {
  onOpenNotifications: () => void;
  unreadCount?: number;
  unreadNotificationCount?: number;
  onOpenAuthModal: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  mobileMenuOpen?: boolean;
  setMobileMenuOpen?: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenNotifications,
  unreadCount = 0,
  unreadNotificationCount,
  onOpenAuthModal,
  activeTab,
  setActiveTab,
  mobileMenuOpen = false,
  setMobileMenuOpen
}) => {
  const { currentUser, logout, switchDemoRole } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const finalUnread = unreadNotificationCount !== undefined ? unreadNotificationCount : unreadCount;

  const roles: { role: UserRole; label: string; iconColor: string; description: string }[] = [
    { role: 'student', label: 'Student', iconColor: 'bg-sky-500', description: 'Alex Chen (Rm A-102)' },
    { role: 'warden', label: 'Hostel Warden', iconColor: 'bg-emerald-600', description: 'Dr. Robert Stone' },
    { role: 'admin', label: 'Chief Admin', iconColor: 'bg-indigo-600', description: 'Prof. Sarah Jenkins' },
    { role: 'security', label: 'Gate Security', iconColor: 'bg-amber-600', description: 'Officer David Ramirez' },
    { role: 'maintenance', label: 'Maintenance Tech', iconColor: 'bg-pink-600', description: 'Tom Bradley' },
    { role: 'mess', label: 'Mess & Nutrition', iconColor: 'bg-teal-600', description: 'Chef Aravind Menon' }
  ];

  return (
    <header className="sticky top-0 z-30 bg-slate-900 border-b border-slate-800 text-slate-100">
      {/* Main Top Bar matching strict single-row 3-zone contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single Brand Wordmark */}
        <div 
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-2.5 cursor-pointer select-none shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
            <Leaf className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">
            EcoHostel<span className="text-emerald-400 font-light ml-1">Cloud</span>
          </span>
        </div>

        {/* Zone 2: Navigation Links (single-line, max 6) */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 shrink-0">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'dashboard'
                ? 'bg-slate-800 text-emerald-400'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('rooms')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'rooms'
                ? 'bg-slate-800 text-emerald-400'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Rooms
          </button>
          <button
            onClick={() => setActiveTab('attendance')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'attendance'
                ? 'bg-slate-800 text-emerald-400'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Gate Pass
          </button>
          <button
            onClick={() => setActiveTab('sustainability')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'sustainability'
                ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/50'
                : 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-950/40'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Eco Campus
          </button>
          <button
            onClick={() => setActiveTab('accessibility')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'accessibility'
                ? 'bg-slate-800 text-sky-400'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Accessibility
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'reports'
                ? 'bg-slate-800 text-emerald-400'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            Reports
          </button>
        </nav>

        {/* Zone 3: Primary Actions (Notifications, Profile/Role selector) */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Notification Bell */}
          <button
            onClick={onOpenNotifications}
            aria-label="View notifications"
            className="relative p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {finalUnread > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {finalUnread}
              </span>
            )}
          </button>

          {/* User Profile / Auth Action */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="flex items-center gap-2 py-1.5 px-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-lg text-sm text-left transition-colors whitespace-nowrap shrink-0"
              >
                <div className="w-7 h-7 rounded-full bg-emerald-700 overflow-hidden shrink-0 flex items-center justify-center text-xs font-semibold text-white">
                  {currentUser.avatarUrl ? (
                    <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-full h-full object-cover" />
                  ) : (
                    currentUser.name.charAt(0)
                  )}
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-semibold text-slate-200 truncate max-w-[120px]">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-emerald-400 capitalize">
                    {currentUser.role}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
              </button>

              {/* Profile Dropdown */}
              {showRoleMenu && (
                <div 
                  className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100"
                  onMouseLeave={() => setShowRoleMenu(false)}
                >
                  <div className="px-4 py-2.5 border-b border-slate-800">
                    <p className="text-xs text-slate-400">Signed in as</p>
                    <p className="text-sm font-semibold text-slate-100 truncate">{currentUser.name}</p>
                    <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
                    {currentUser.rollNo && (
                      <p className="text-xs text-emerald-400 font-mono mt-0.5">Roll: {currentUser.rollNo}</p>
                    )}
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setActiveTab('dashboard');
                        setShowRoleMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      View Profile & Dashboard
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('reports');
                        setShowRoleMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-emerald-400" />
                      Campus Reports & Audits
                    </button>
                  </div>

                  <div className="pt-1 border-t border-slate-800">
                    <button
                      onClick={() => {
                        setShowRoleMenu(false);
                        onOpenAuthModal();
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-slate-300 hover:bg-slate-800 flex items-center gap-2"
                    >
                      <Shield className="w-4 h-4 text-emerald-400" />
                      Switch Account / Register
                    </button>
                    <button
                      onClick={() => {
                        logout();
                        setShowRoleMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuthModal}
              className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
