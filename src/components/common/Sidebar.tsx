import React from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  BedDouble,
  QrCode,
  Wrench,
  Users,
  CreditCard,
  UtensilsCrossed,
  Accessibility,
  Leaf,
  BarChart3,
  ChevronRight,
  LogOut,
  UserCheck
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
  unreadCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen,
  mobileOpen,
  setMobileOpen
}) => {
  const { currentUser, logout } = useAuth();
  const effectiveOpen = mobileOpen !== undefined ? mobileOpen : (isOpen || false);
  const handleClose = () => {
    if (setMobileOpen) setMobileOpen(false);
    if (setIsOpen) setIsOpen(false);
  };
  const role = currentUser?.role || 'student';

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: 'Hub' },
    { id: 'rooms', label: 'Rooms & Allotment', icon: BedDouble, count: 4 },
    { id: 'attendance', label: 'Gate Pass & Entry', icon: QrCode, badge: 'QR' },
    { id: 'complaints', label: 'Maintenance & Tickets', icon: Wrench, count: 3 },
    { id: 'visitors', label: 'Visitor Logs', icon: Users },
    { id: 'fees', label: 'Hostel Fees & Billing', icon: CreditCard },
    { id: 'mess', label: 'Mess & Nutrition', icon: UtensilsCrossed, badge: 'Farm-to-Fork' },
    { id: 'accessibility', label: 'Inclusive Living', icon: Accessibility, badge: 'Universal' },
    { id: 'sustainability', label: 'Eco-Campus Tracking', icon: Leaf, highlight: true },
    { id: 'reports', label: 'Analytics & Audits', icon: BarChart3 }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {effectiveOpen && (
        <div
          className="fixed inset-0 bg-slate-950/70 z-20 md:hidden backdrop-blur-xs"
          onClick={handleClose}
        />
      )}

      <aside
        className={`fixed md:sticky top-16 md:top-24 h-[calc(100vh-4rem)] md:h-[calc(100vh-6rem)] w-64 bg-slate-900 border-r border-slate-800 z-20 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          effectiveOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 space-y-1 overflow-y-auto">
          <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Hostel Modules
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  handleClose();
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                  isActive
                    ? item.highlight
                      ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40 shadow-xs'
                      : 'bg-slate-800 text-emerald-400 border border-slate-700 shadow-xs'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive
                        ? item.highlight
                          ? 'text-emerald-400'
                          : 'text-emerald-400'
                        : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {item.badge && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                      {item.badge}
                    </span>
                  )}
                  {item.highlight && !isActive && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom User Card & Sustainability Status */}
        <div className="border-t border-slate-800/80 bg-slate-950/60 divide-y divide-slate-850">
          {currentUser && (
            <div className="p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center shrink-0">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-200 truncate">{currentUser.name}</p>
                  <p className="text-[10px] text-emerald-400 capitalize truncate">{currentUser.role}</p>
                </div>
              </div>
              <button
                onClick={() => logout()}
                title="Sign out of portal"
                className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="p-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                Eco Compliance
              </span>
              <span className="text-[11px] font-bold text-emerald-400">91.2%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '91.2%' }}></div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
