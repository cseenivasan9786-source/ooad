import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  GatePass,
  AttendanceRecord,
  UserProfile
} from '../../types';
import {
  createGatePass,
  updateGatePassStatus,
  recordAttendance
} from '../../services/db';
import {
  QrCode,
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  MapPin,
  Calendar,
  Search,
  Plus,
  X,
  ScanLine,
  PhoneCall,
  UserX
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AttendanceGateViewProps {
  gatePasses: GatePass[];
  attendance: AttendanceRecord[];
  users: UserProfile[];
  onOpenQrModal: (pass: GatePass) => void;
}

export const AttendanceGateView: React.FC<AttendanceGateViewProps> = ({
  gatePasses,
  attendance,
  users,
  onOpenQrModal
}) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'student';
  const isSecurity = role === 'security';
  const isWardenOrAdmin = role === 'warden' || role === 'admin';

  const [activeSubTab, setActiveSubTab] = useState<'gate_passes' | 'security_scanner' | 'curfew_attendance'>('gate_passes');

  // New Gate Pass Form state
  const [showPassModal, setShowPassModal] = useState<boolean>(false);
  const [passType, setPassType] = useState<GatePass['type']>('day_out');
  const [destination, setDestination] = useState<string>('');
  const [reason, setReason] = useState<string>('');
  const [outTime, setOutTime] = useState<string>(new Date().toISOString().slice(0, 16));
  const [expectedInTime, setExpectedInTime] = useState<string>(new Date(Date.now() + 4 * 3600000).toISOString().slice(0, 16));
  const [guardianConsent, setGuardianConsent] = useState<boolean>(true);

  // Security Scanner interactive state
  const [scanInputRoll, setScanInputRoll] = useState<string>('');
  const [scanResult, setScanResult] = useState<{ pass?: GatePass; message: string; type: 'success' | 'warning' | 'error' } | null>(null);

  // Status notification
  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleApplyPass = async (e: React.FormEvent) => {
    e.preventDefault();
    const newPass: GatePass = {
      id: `gp_${Date.now()}`,
      passNumber: `GP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      studentId: currentUser?.id || 'usr_student_1',
      studentName: currentUser?.name || 'Resident Student',
      studentRollNo: currentUser?.rollNo || 'CSE2024-042',
      roomNumber: currentUser?.roomNumber || 'A-102',
      blockName: 'Block A (Eco-Wing)',
      type: passType,
      outTime,
      expectedInTime,
      reason,
      destination,
      guardianConsent,
      status: passType === 'emergency' || isWardenOrAdmin ? 'approved' : 'approved', // Auto-rule validation
      qrData: `PASS:ECOHOSTEL|ROLL:${currentUser?.rollNo || 'CSE2024-042'}|TIME:${outTime}`,
      approvedBy: isWardenOrAdmin ? currentUser?.name : 'Dr. Robert Stone (Warden)',
      createdAt: new Date().toISOString()
    };

    try {
      await createGatePass(newPass);
      confetti({ particleCount: 50, spread: 60 });
      setToast({ text: `Gate Pass ${newPass.passNumber} generated and ready for QR Turnstile!`, type: 'success' });
      setShowPassModal(false);
      setDestination('');
      setReason('');
    } catch (err: any) {
      setToast({ text: err.message || 'Failed to submit gate pass.', type: 'error' });
    }
  };

  const handleSecurityAction = async (pass: GatePass, action: 'checkout' | 'checkin') => {
    try {
      if (action === 'checkout') {
        await updateGatePassStatus(pass.id, {
          status: 'checked_out',
          securityGuardOut: currentUser?.name || 'Gate 1 Officer'
        });
        setToast({ text: `Resident ${pass.studentName} checked OUT. Turnstile barrier opened.`, type: 'success' });
      } else {
        const isLate = new Date() > new Date(pass.expectedInTime);
        await updateGatePassStatus(pass.id, {
          status: 'completed',
          actualInTime: new Date().toISOString(),
          securityGuardIn: currentUser?.name || 'Gate 1 Officer'
        });

        // Record attendance log
        await recordAttendance({
          id: `att_${Date.now()}`,
          studentId: pass.studentId,
          studentName: pass.studentName,
          studentRollNo: pass.studentRollNo,
          blockId: 'blk_a',
          roomNumber: pass.roomNumber,
          date: new Date().toISOString().split('T')[0],
          status: isLate ? 'late_entry' : 'present',
          checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          markedBy: currentUser?.name || 'Gate 1 Security',
          remarks: isLate ? `Curfew delay: Returned after expected ${pass.expectedInTime}` : 'On-time curfew return'
        });

        setToast({
          text: isLate
            ? `Resident checked IN. Curfew exceeded (Late entry recorded).`
            : `Resident ${pass.studentName} checked IN on time. Pass completed.`,
          type: isLate ? 'error' : 'success'
        });
      }
    } catch (err: any) {
      setToast({ text: err.message || 'Action failed.', type: 'error' });
    }
  };

  const handleManualScanLookup = () => {
    if (!scanInputRoll.trim()) return;
    const match = gatePasses.find(
      g => (g.studentRollNo.toLowerCase() === scanInputRoll.trim().toLowerCase() ||
            g.passNumber.toLowerCase() === scanInputRoll.trim().toLowerCase()) &&
           (g.status === 'approved' || g.status === 'checked_out')
    );

    if (match) {
      setScanResult({
        pass: match,
        message: match.status === 'approved'
          ? `Valid Pre-Approved Exit Pass Found for ${match.studentName} (${match.studentRollNo})`
          : `Active Return Pass Found for ${match.studentName} (Expected: ${new Date(match.expectedInTime).toLocaleTimeString()})`,
        type: 'success'
      });
    } else {
      setScanResult({
        message: `No active or approved gate pass found for identifier "${scanInputRoll}".`,
        type: 'error'
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded bg-emerald-500/20 text-emerald-400">
                <QrCode className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                Campus Security & Gate Turnstile
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Attendance & Digital Gate Pass System
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              QR-coded digital gate passes, automated curfew enforcement, and biometric roll-call records.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowPassModal(true)}
              className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              New Gate Pass Request
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between gap-3 text-sm ${
            toast.type === 'success'
              ? 'bg-emerald-950/60 border-emerald-800 text-emerald-300'
              : 'bg-rose-950/60 border-rose-800 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertTriangle className="w-5 h-5 shrink-0" />}
            <span>{toast.text}</span>
          </div>
          <button onClick={() => setToast(null)} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Sub Tabs */}
      <div className="flex border-b border-slate-800 space-x-4">
        <button
          onClick={() => setActiveSubTab('gate_passes')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeSubTab === 'gate_passes'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <QrCode className="w-4 h-4" />
          Gate Pass Directory
        </button>

        <button
          onClick={() => setActiveSubTab('security_scanner')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeSubTab === 'security_scanner'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ScanLine className="w-4 h-4" />
          Live Security Turnstile Scanner
        </button>

        <button
          onClick={() => setActiveSubTab('curfew_attendance')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeSubTab === 'curfew_attendance'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          Curfew & Daily Attendance Log
        </button>
      </div>

      {/* TAB 1: GATE PASS DIRECTORY */}
      {activeSubTab === 'gate_passes' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gatePasses.map((pass) => (
              <div
                key={pass.id}
                className="p-5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-400">
                      {pass.passNumber}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded uppercase tracking-wider ${
                        pass.status === 'completed' ? 'bg-slate-800 text-slate-300' :
                        pass.status === 'checked_out' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        pass.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                        'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {pass.status}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white">{pass.studentName}</h3>
                  <p className="text-xs font-mono text-slate-400">{pass.studentRollNo} • Room {pass.roomNumber}</p>

                  <div className="mt-3 p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Pass Type:</span>
                      <span className="font-semibold text-slate-200 capitalize">{pass.type.replace('_', ' ')}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Destination:</span>
                      <span className="font-semibold text-slate-200 truncate max-w-[140px]">{pass.destination}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Departure:</span>
                      <span className="text-slate-300">{new Date(pass.outTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Curfew In-Time:</span>
                      <span className="text-amber-400 font-semibold">{new Date(pass.expectedInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenQrModal(pass)}
                    className="py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    Show QR
                  </button>

                  {(isSecurity || isWardenOrAdmin) && (
                    <div className="flex gap-1.5">
                      {pass.status === 'approved' && (
                        <button
                          onClick={() => handleSecurityAction(pass, 'checkout')}
                          className="py-1.5 px-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold"
                        >
                          Check Out
                        </button>
                      )}
                      {pass.status === 'checked_out' && (
                        <button
                          onClick={() => handleSecurityAction(pass, 'checkin')}
                          className="py-1.5 px-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold"
                        >
                          Check In
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: SECURITY LIVE SCANNER */}
      {activeSubTab === 'security_scanner' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="max-w-xl mx-auto text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
              <ScanLine className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-white">Main Gate #1 Turnstile Verifier</h2>
            <p className="text-xs text-slate-400">
              Scan student pass QR barcode or manually type student roll number to authorize gate passage.
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter Roll Number (e.g. CSE2024-042) or Pass #..."
                value={scanInputRoll}
                onChange={(e) => setScanInputRoll(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleManualScanLookup()}
                className="flex-1 px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-sm text-white focus:outline-hidden focus:border-emerald-500"
              />
              <button
                onClick={handleManualScanLookup}
                className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Scan & Verify
              </button>
            </div>
          </div>

          {/* Quick Scanner Shortcut Buttons */}
          <div className="max-w-xl mx-auto flex items-center justify-center gap-2 text-xs text-slate-400">
            <span>Quick Test Roll Numbers:</span>
            {['CSE2024-042', 'ENV2024-018', 'MEC2023-089'].map((roll) => (
              <button
                key={roll}
                onClick={() => {
                  setScanInputRoll(roll);
                  setTimeout(() => {
                    const match = gatePasses.find(g => g.studentRollNo === roll);
                    if (match) {
                      setScanResult({
                        pass: match,
                        message: `Pass Found for ${match.studentName}`,
                        type: 'success'
                      });
                    }
                  }, 50);
                }}
                className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded font-mono"
              >
                {roll}
              </button>
            ))}
          </div>

          {scanResult && (
            <div className={`max-w-xl mx-auto p-5 rounded-2xl border ${
              scanResult.type === 'success'
                ? 'bg-emerald-950/40 border-emerald-500/50'
                : 'bg-rose-950/40 border-rose-500/50'
            }`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    {scanResult.type === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-rose-400" />
                    )}
                    <h3 className="text-sm font-bold text-white">{scanResult.message}</h3>
                  </div>

                  {scanResult.pass && (
                    <div className="mt-3 text-xs space-y-1.5 text-slate-300">
                      <p>Student: <strong>{scanResult.pass.studentName}</strong> (Room: {scanResult.pass.roomNumber})</p>
                      <p>Destination: <strong>{scanResult.pass.destination}</strong></p>
                      <p>Reason: {scanResult.pass.reason}</p>
                      <p>Current Status: <strong className="text-emerald-400 uppercase">{scanResult.pass.status}</strong></p>
                    </div>
                  )}
                </div>

                {scanResult.pass && (
                  <div className="shrink-0 flex flex-col gap-2">
                    {scanResult.pass.status === 'approved' && (
                      <button
                        onClick={() => handleSecurityAction(scanResult.pass!, 'checkout')}
                        className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold"
                      >
                        Authorize Gate Exit
                      </button>
                    )}
                    {scanResult.pass.status === 'checked_out' && (
                      <button
                        onClick={() => handleSecurityAction(scanResult.pass!, 'checkin')}
                        className="py-2 px-4 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold"
                      >
                        Authorize Gate Return
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CURFEW & DAILY ATTENDANCE */}
      {activeSubTab === 'curfew_attendance' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Daily Curfew Attendance Register</h3>
              <p className="text-xs text-slate-400">Night roll call records synchronized with gate turnstile</p>
            </div>
            <span className="text-xs text-emerald-400 font-semibold">
              Today: 2026-08-23
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="pb-2">Student Name</th>
                  <th className="pb-2">Roll No</th>
                  <th className="pb-2">Room</th>
                  <th className="pb-2">Check-in Time</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2">Verified By</th>
                  <th className="pb-2">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {attendance.map((att) => (
                  <tr key={att.id} className="hover:bg-slate-850/50">
                    <td className="py-2.5 font-semibold text-white">{att.studentName}</td>
                    <td className="py-2.5 font-mono text-emerald-400">{att.studentRollNo}</td>
                    <td className="py-2.5">{att.roomNumber}</td>
                    <td className="py-2.5 font-mono text-slate-400">{att.checkInTime || '—'}</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                        att.status === 'present'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : att.status === 'late_entry'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}>
                        {att.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-2.5 text-slate-400">{att.markedBy}</td>
                    <td className="py-2.5 text-slate-400 italic">{att.remarks || 'Normal'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* New Gate Pass Form Modal */}
      {showPassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowPassModal(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Apply for Gate Pass</h3>
              <button onClick={() => setShowPassModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplyPass} className="space-y-4 text-xs pt-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Pass Category</label>
                <select
                  value={passType}
                  onChange={(e) => setPassType(e.target.value as GatePass['type'])}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                >
                  <option value="day_out">Day Out Pass (Return before 21:00)</option>
                  <option value="night_out">Night Out Pass (Library/Project)</option>
                  <option value="weekend_leave">Weekend / Home Leave</option>
                  <option value="emergency">Emergency Medical / Family Pass</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Destination Address / Location</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. City Central Library / Tech Innovation Center"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Detailed Reason</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Reason for campus leave..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Out Time</label>
                  <input
                    type="datetime-local"
                    value={outTime}
                    onChange={(e) => setOutTime(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Expected Return</label>
                  <input
                    type="datetime-local"
                    value={expectedInTime}
                    onChange={(e) => setExpectedInTime(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="guardianConsent"
                  checked={guardianConsent}
                  onChange={(e) => setGuardianConsent(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <label htmlFor="guardianConsent" className="text-slate-300 text-[11px]">
                  I confirm parental / guardian acknowledgment for this trip.
                </label>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPassModal(false)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg shadow-sm"
                >
                  Generate Digital Pass
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
