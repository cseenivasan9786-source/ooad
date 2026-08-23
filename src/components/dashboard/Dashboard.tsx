import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  HostelBlock,
  Room,
  GatePass,
  Complaint,
  SustainabilityMetric,
  FeeInvoice,
  AccessibilityRequest,
  WingEcoScore,
  UserProfile
} from '../../types';
import { updateStudentApprovalStatus } from '../../services/db';
import confetti from 'canvas-confetti';
import {
  BedDouble,
  Users,
  QrCode,
  Wrench,
  Leaf,
  Sun,
  Droplets,
  CreditCard,
  Accessibility,
  UtensilsCrossed,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  AlertTriangle,
  Plus,
  BarChart3,
  ChevronRight,
  CheckCircle2,
  GraduationCap,
  UserCheck,
  UserX
} from 'lucide-react';

interface DashboardProps {
  blocks?: HostelBlock[];
  rooms?: Room[];
  allocations?: any[];
  gatePasses?: GatePass[];
  complaints?: Complaint[];
  sustainability?: SustainabilityMetric[];
  sustainabilityMetrics?: SustainabilityMetric[];
  ecoScores?: WingEcoScore[];
  fees?: FeeInvoice[];
  notifications?: any[];
  accessibilityRequests?: AccessibilityRequest[];
  users?: UserProfile[];
  setActiveTab?: (tab: string) => void;
  onNavigate?: (tab: string) => void;
  onOpenGatePassModal?: () => void;
  onOpenComplaintModal?: () => void;
  onSelectPassForQr?: (pass: GatePass) => void;
  onOpenQr?: (pass: GatePass) => void;
  onQuickGatePass?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  blocks = [],
  rooms = [],
  gatePasses = [],
  complaints = [],
  sustainability = [],
  sustainabilityMetrics,
  ecoScores = [],
  fees = [],
  accessibilityRequests = [],
  users = [],
  setActiveTab,
  onNavigate,
  onSelectPassForQr,
  onOpenQr
}) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'student';
  const isStaff = role === 'warden' || role === 'admin';
  const pendingStudents = users.filter(u => u.role === 'student' && u.approvalStatus === 'pending_warden');

  const handleNav = (tab: string) => {
    if (setActiveTab) setActiveTab(tab);
    if (onNavigate) onNavigate(tab);
  };

  const handleQr = (pass: GatePass) => {
    if (onSelectPassForQr) onSelectPassForQr(pass);
    if (onOpenQr) onOpenQr(pass);
  };

  const activeSust = (sustainability && sustainability.length > 0)
    ? sustainability
    : (sustainabilityMetrics || []);

  const safeRooms = Array.isArray(rooms) ? rooms : [];
  const safeGatePasses = Array.isArray(gatePasses) ? gatePasses : [];
  const safeComplaints = Array.isArray(complaints) ? complaints : [];
  const safeEcoScores = Array.isArray(ecoScores) ? ecoScores : [];
  const safeFees = Array.isArray(fees) ? fees : [];

  // Computed metrics
  const totalBeds = safeRooms.reduce((acc, r) => acc + (r?.capacity || 0), 0);
  const occupiedBeds = safeRooms.reduce((acc, r) => acc + (r?.occupiedCount || 0), 0);
  const occupancyPercent = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;

  const activeGatePasses = safeGatePasses.filter(g => g?.status === 'checked_out' || g?.status === 'approved');
  const pendingComplaints = safeComplaints.filter(c => c?.status !== 'resolved' && c?.status !== 'closed');
  const urgentTickets = safeComplaints.filter(c => c?.priority === 'urgent_accessibility' || c?.priority === 'high');

  const totalSolarKwh = activeSust.reduce((acc, s) => acc + (s?.solarGeneratedKwh || 0), 0);
  const totalWaterSaved = activeSust.reduce((acc, s) => acc + (s?.rainwaterHarvestedLitres || 0), 0);
  const totalCarbonOffset = activeSust.reduce((acc, s) => acc + (s?.carbonOffsetKg || 0), 0);

  // Student specific
  const studentPasses = safeGatePasses.filter(g => g?.studentId === currentUser?.id);
  const studentComplaints = safeComplaints.filter(c => c?.studentId === currentUser?.id);
  const studentFee = safeFees.find(f => f?.studentId === currentUser?.id);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 capitalize">
                {role} Portal
              </span>
              <span className="text-xs text-slate-400">
                Eco-Certified Sustainable Campus Living
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Welcome back, {currentUser?.name || 'Resident'}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {role === 'student' && `Assigned Room: ${currentUser?.roomNumber || 'A-102'} (${currentUser?.bedNumber || 'Bed 1'}) • Department: ${currentUser?.department || 'Engineering'}`}
              {role === 'warden' && 'Supervising 4 Hostel Wings • 350+ Residents • Universal Accessibility Active'}
              {role === 'admin' && 'Enterprise System Overview • Real-time Cloud Telemetry & Governance'}
              {role === 'security' && 'Main Gate 1 Turnstiles • Live In/Out Curfew Clearance Monitor'}
              {role === 'maintenance' && 'Facilities & Solar Maintenance Queue • Priority Accessibility Repairs'}
              {role === 'mess' && 'Zero-Waste Kitchen & Nutrition Center • Organic Farm-to-Fork Plan'}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {role === 'student' && (
              <>
                <button
                  onClick={() => handleNav('attendance')}
                  className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm whitespace-nowrap"
                >
                  <QrCode className="w-4 h-4" />
                  Request Gate Pass
                </button>
                <button
                  onClick={() => handleNav('complaints')}
                  className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Wrench className="w-4 h-4 text-emerald-400" />
                  Lodge Complaint
                </button>
              </>
            )}

            {role === 'warden' && (
              <button
                onClick={() => handleNav('rooms')}
                className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm whitespace-nowrap"
              >
                <BedDouble className="w-4 h-4" />
                Manage Room Allocations
              </button>
            )}

            {role === 'security' && (
              <button
                onClick={() => handleNav('attendance')}
                className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm whitespace-nowrap"
              >
                <QrCode className="w-4 h-4" />
                Open Gate Turnstile Scanner
              </button>
            )}

            <button
              onClick={() => handleNav('reports')}
              className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              Campus Reports & Audits
            </button>
          </div>
        </div>
      </div>

      {/* Top 4 Essential High-Level Metric Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Occupancy */}
        <div 
          onClick={() => handleNav('rooms')}
          className="p-5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Occupancy</span>
            <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
              <BedDouble className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{occupancyPercent}%</span>
            <span className="text-xs text-slate-400">({occupiedBeds}/{totalBeds} beds)</span>
          </div>
          <div className="mt-2 w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-sky-500 h-full rounded-full" style={{ width: `${occupancyPercent}%` }}></div>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
            <span>4 Wings Monitored</span>
            <span className="text-sky-400 group-hover:underline flex items-center">View matrix &rarr;</span>
          </p>
        </div>

        {/* Metric 2: Solar Generation */}
        <div 
          onClick={() => handleNav('sustainability')}
          className="p-5 bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Solar Power Today</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Sun className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{totalSolarKwh}</span>
            <span className="text-xs text-amber-400 font-semibold">kWh Generated</span>
          </div>
          <div className="mt-2 w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-amber-400 h-full rounded-full" style={{ width: '74%' }}></div>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
            <span>Offset: {totalCarbonOffset} kg CO2</span>
            <span className="text-emerald-400 group-hover:underline flex items-center">Eco metrics &rarr;</span>
          </p>
        </div>

        {/* Metric 3: Active Gate Passes / Curfew */}
        <div 
          onClick={() => handleNav('attendance')}
          className="p-5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Out-of-Hostel Residents</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <QrCode className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{activeGatePasses.length}</span>
            <span className="text-xs text-emerald-400 font-semibold">Active Passes</span>
          </div>
          <div className="mt-2 w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: '45%' }}></div>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
            <span>Night Curfew: 21:00</span>
            <span className="text-emerald-400 group-hover:underline flex items-center">Gate log &rarr;</span>
          </p>
        </div>

        {/* Metric 4: Maintenance / Accessibility Requests */}
        <div 
          onClick={() => handleNav('complaints')}
          className="p-5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Active Work Orders</span>
            <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400">
              <Wrench className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{pendingComplaints.length}</span>
            <span className="text-xs text-rose-400 font-semibold">({urgentTickets.length} Priority)</span>
          </div>
          <div className="mt-2 w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-pink-500 h-full rounded-full" style={{ width: '60%' }}></div>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center justify-between">
            <span>Avg SLA: 2.4 hrs</span>
            <span className="text-pink-400 group-hover:underline flex items-center">Dispatch &rarr;</span>
          </p>
        </div>
      </div>

      {/* Main Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Role Actions & Live Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Warden / Admin Pending Student Registrations Queue */}
          {isStaff && pendingStudents.length > 0 && (
            <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-5 shadow-lg shadow-amber-950/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <span>Pending Student Registration Applications</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/20 text-amber-300 font-mono">
                        {pendingStudents.length} awaiting approval
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400">
                      New resident accounts awaiting Warden verification & room allotment
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleNav('rooms')}
                  className="text-xs text-emerald-400 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <span>Open Wing Matrix</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2.5 pt-1">
                {pendingStudents.slice(0, 3).map((ps) => (
                  <div
                    key={ps.id}
                    className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{ps.name}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-400">
                          {ps.rollNo || 'Pending ID'}
                        </span>
                        <span className="text-[10px] text-amber-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Pending Review
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {ps.department} &bull; {ps.email}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={async () => {
                          try {
                            await updateStudentApprovalStatus(ps.id, 'approved');
                            confetti({ particleCount: 40, spread: 50 });
                          } catch (e) {
                            console.warn('Approval error:', e);
                          }
                        }}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <UserCheck className="w-3 h-3" />
                        <span>Approve</span>
                      </button>
                      <button
                        onClick={() => handleNav('rooms')}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Allot Room</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Student Profile Card (if Student role) */}
          {role === 'student' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">My Resident Identity & Digital QR</h3>
                    <p className="text-xs text-slate-400">Roll No: {currentUser?.rollNo || 'CSE2024-042'}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const pass = studentPasses[0] || safeGatePasses[0];
                    if (pass) handleQr(pass);
                  }}
                  className="py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                  View Active Pass QR
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                <div>
                  <span className="text-[11px] text-slate-400 block">Hostel Wing</span>
                  <span className="text-xs font-semibold text-slate-200">Block A (Eco-Wing)</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">Room & Bed</span>
                  <span className="text-xs font-semibold text-emerald-400">A-102 (Bed 1)</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">Curfew Compliance</span>
                  <span className="text-xs font-semibold text-emerald-400">100% On-Time</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">Fee Status</span>
                  <span className="text-xs font-semibold text-emerald-400">Paid In Full</span>
                </div>
              </div>
            </div>
          )}

          {/* Quick Gate Passes Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Recent Digital Gate Passes</h3>
                  <p className="text-xs text-slate-400">Live entry/exit passes for turnstile scanning</p>
                </div>
              </div>
              <button
                onClick={() => handleNav('attendance')}
                className="text-xs text-emerald-400 hover:underline font-semibold"
              >
                All Passes &rarr;
              </button>
            </div>

            <div className="divide-y divide-slate-800">
              {safeGatePasses.slice(0, 3).map((pass) => (
                <div key={pass.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-mono text-emerald-400 shrink-0">
                      {pass.roomNumber}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-200">{pass.studentName}</span>
                        <span className="text-[10px] font-mono text-slate-400">({pass.studentRollNo})</span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate max-w-xs">{pass.destination} • {pass.reason}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded uppercase tracking-wider ${
                      pass.status === 'completed' ? 'bg-slate-800 text-slate-300' :
                      pass.status === 'checked_out' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                      pass.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {pass.status}
                    </span>

                    <button
                      onClick={() => handleQr(pass)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 hover:text-white transition-colors"
                      title="View QR Token"
                    >
                      <QrCode className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Maintenance & Accessibility Work Orders */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Maintenance & Accessibility Tickets</h3>
                  <p className="text-xs text-slate-400">Cloud Storage photos attached with SLA tracking</p>
                </div>
              </div>
              <button
                onClick={() => handleNav('complaints')}
                className="text-xs text-emerald-400 hover:underline font-semibold"
              >
                View Tickets &rarr;
              </button>
            </div>

            <div className="space-y-3">
              {safeComplaints.slice(0, 3).map((comp) => (
                <div key={comp.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {comp.ticketNumber}
                      </span>
                      {comp.priority === 'urgent_accessibility' && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                          <Accessibility className="w-3 h-3" />
                          Urgent Accessibility
                        </span>
                      )}
                      <span className="text-xs font-semibold text-slate-200">{comp.title}</span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1">{comp.description}</p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-1">
                      <span>Room: <strong className="text-slate-300">{comp.roomNumber}</strong></span>
                      <span>Category: <strong className="text-slate-300 capitalize">{comp.category}</strong></span>
                      <span>Assigned: <strong className="text-emerald-400">{comp.assignedTo || 'Unassigned'}</strong></span>
                    </div>
                  </div>

                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider shrink-0 ${
                    comp.status === 'resolved' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                    comp.status === 'in_progress' ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30' :
                    'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}>
                    {comp.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Sustainability Trophy & Quick Modules */}
        <div className="space-y-6">
          {/* Inter-Wing Green Challenge Leaderboard */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Green Wing Challenge</h3>
              </div>
              <button
                onClick={() => handleNav('sustainability')}
                className="text-xs text-emerald-400 hover:underline font-semibold"
              >
                Leaderboard &rarr;
              </button>
            </div>

            <div className="space-y-3">
              {safeEcoScores.map((score, idx) => (
                <div
                  key={score.blockId}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                    idx === 0
                      ? 'bg-emerald-950/40 border-emerald-500/40'
                      : 'bg-slate-950 border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      idx === 0 ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}>
                      #{score.rank}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-200">{score.blockName.split(' - ')[0]}</p>
                      <p className="text-[10px] text-emerald-400 font-medium">{score.badge}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-white">{score.totalGreenPoints}</span>
                    <span className="text-[10px] text-slate-400 block">Green pts</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span>Rainwater Saved:</span>
              <span className="text-sky-400 font-semibold">{totalWaterSaved.toLocaleString()} L</span>
            </div>
          </div>

          {/* Special Accessibility Spotlight */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Accessibility className="w-4 h-4 text-sky-400" />
              <h3 className="text-sm font-bold text-white">Universal Campus Access</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Block C features zero-step ramp elevation, braille lifts, roll-in showers, and dedicated assistive study buddies.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleNav('accessibility')}
                className="w-full py-2 px-3 bg-sky-950/60 hover:bg-sky-900/80 text-sky-300 border border-sky-800/60 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                <Accessibility className="w-3.5 h-3.5" />
                Accessibility Portal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
