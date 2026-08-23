import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { VisitorPass } from '../../types';
import { createVisitorPass, updateVisitorStatus } from '../../services/db';
import {
  Users,
  Plus,
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertTriangle,
  User,
  Phone,
  Calendar,
  X,
  CreditCard,
  FileBadge
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface VisitorManagementViewProps {
  visitors: VisitorPass[];
}

export const VisitorManagementView: React.FC<VisitorManagementViewProps> = ({ visitors }) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'student';
  const isSecurityOrWarden = role === 'security' || role === 'warden' || role === 'admin';

  const [showRegisterModal, setShowRegisterModal] = useState<boolean>(false);
  const [visitorName, setVisitorName] = useState<string>('');
  const [visitorPhone, setVisitorPhone] = useState<string>('');
  const [visitorIdType, setVisitorIdType] = useState<string>('State Driver License');
  const [visitorIdNumber, setVisitorIdNumber] = useState<string>('');
  const [studentRollNo, setStudentRollNo] = useState<string>(currentUser?.rollNo || 'CSE2024-042');
  const [studentName, setStudentName] = useState<string>(currentUser?.name || 'Alex Chen');
  const [studentRoom, setStudentRoom] = useState<string>(currentUser?.roomNumber || 'A-102');
  const [relation, setRelation] = useState<string>('Parent / Guardian');
  const [purpose, setPurpose] = useState<string>('');
  const [visitDate, setVisitDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const [selectedVisitorForBadge, setSelectedVisitorForBadge] = useState<VisitorPass | null>(null);
  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleRegisterVisitor = async (e: React.FormEvent) => {
    e.preventDefault();

    const newVisitor: VisitorPass = {
      id: `vis_${Date.now()}`,
      visitorName,
      visitorPhone,
      visitorIdType,
      visitorIdNumber,
      studentId: currentUser?.id || 'usr_student_1',
      studentName,
      studentRollNo,
      studentRoom,
      relation,
      purpose,
      visitDate,
      status: isSecurityOrWarden ? 'checked_in' : 'pre_registered',
      inTime: isSecurityOrWarden ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : undefined,
      approvedByWarden: true,
      securityOfficer: currentUser?.name || 'Gate Officer David Ramirez',
      photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
    };

    try {
      await createVisitorPass(newVisitor);
      confetti({ particleCount: 40, spread: 60 });
      setToast({ text: `Visitor pass for ${visitorName} registered successfully!`, type: 'success' });
      setShowRegisterModal(false);
      setVisitorName('');
      setVisitorPhone('');
      setVisitorIdNumber('');
      setPurpose('');
    } catch (err: any) {
      setToast({ text: err.message || 'Registration failed.', type: 'error' });
    }
  };

  const handleCheckoutVisitor = async (visId: string) => {
    try {
      await updateVisitorStatus(visId, {
        status: 'completed',
        outTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      setToast({ text: 'Visitor checked out successfully.', type: 'success' });
    } catch (err: any) {
      setToast({ text: err.message || 'Checkout failed.', type: 'error' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded bg-emerald-500/20 text-emerald-400">
                <Users className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                Campus Security & Guest Clearance
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Visitor Registration & Digital Badge Passes
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Pre-registration, identity verification, warden approval, and visitor check-in log.
            </p>
          </div>

          <button
            onClick={() => setShowRegisterModal(true)}
            className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Register New Guest / Visitor
          </button>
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

      {/* Visitors Roster */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visitors.map((v) => (
          <div
            key={v.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-800 shrink-0 border border-slate-700">
                    <img
                      src={v.photoUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'}
                      alt={v.visitorName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{v.visitorName}</h3>
                    <p className="text-xs text-slate-400">{v.relation}</p>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    v.status === 'checked_in'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : v.status === 'completed'
                      ? 'bg-slate-800 text-slate-400'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {v.status.replace('_', ' ')}
                </span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Host Student:</span>
                  <span className="font-semibold text-slate-200">{v.studentName} ({v.studentRoom})</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Contact:</span>
                  <span className="font-mono text-slate-300">{v.visitorPhone}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>ID Proof:</span>
                  <span className="text-slate-300">{v.visitorIdType} ({v.visitorIdNumber})</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Purpose:</span>
                  <span className="text-slate-300 truncate max-w-[150px]">{v.purpose}</span>
                </div>
                <div className="flex justify-between text-slate-400 pt-1 border-t border-slate-800">
                  <span>In Time / Out:</span>
                  <span className="text-emerald-400 font-semibold">{v.inTime || 'Pre-reg'} {v.outTime ? `→ ${v.outTime}` : ''}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex gap-2">
              <button
                onClick={() => setSelectedVisitorForBadge(v)}
                className="py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-sky-400 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <FileBadge className="w-3.5 h-3.5" />
                Badge Pass
              </button>

              {isSecurityOrWarden && v.status === 'checked_in' && (
                <button
                  onClick={() => handleCheckoutVisitor(v.id)}
                  className="flex-1 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-colors"
                >
                  Mark Check-Out
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Visitor Registration Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowRegisterModal(false)} />
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Register Campus Visitor / Guest</h3>
              <button onClick={() => setShowRegisterModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterVisitor} className="space-y-3.5 text-xs pt-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Visitor Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Eleanor Vance"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Visitor Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={visitorPhone}
                    onChange={(e) => setVisitorPhone(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">ID Document Type</label>
                  <select
                    value={visitorIdType}
                    onChange={(e) => setVisitorIdType(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="State Driver License">State Driver License</option>
                    <option value="Passport">Passport</option>
                    <option value="National ID Card">National ID Card</option>
                    <option value="University Faculty Card">University Faculty Card</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">ID Document Number</label>
                  <input
                    type="text"
                    required
                    placeholder="DL-XXXX-9999"
                    value={visitorIdNumber}
                    onChange={(e) => setVisitorIdNumber(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Student Host Roll No</label>
                  <input
                    type="text"
                    value={studentRollNo}
                    onChange={(e) => setStudentRollNo(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Relationship</label>
                  <select
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="Parent / Guardian">Parent / Guardian</option>
                    <option value="Sibling / Family">Sibling / Family</option>
                    <option value="Academic Mentor / Guest">Academic Mentor / Guest</option>
                    <option value="Friend / Peer">Friend / Peer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Purpose of Campus Visit</label>
                <textarea
                  rows={2}
                  required
                  placeholder="e.g. Delivering study supplies, family weekend meeting..."
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg shadow-sm"
                >
                  Authorize & Issue Pass
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Visitor ID Badge Modal */}
      {selectedVisitorForBadge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setSelectedVisitorForBadge(null)} />
          <div className="relative w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden z-10">
            <div className="p-4 bg-sky-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileBadge className="w-5 h-5" />
                <h3 className="text-sm font-bold">Campus Visitor Pass</h3>
              </div>
              <button onClick={() => setSelectedVisitorForBadge(null)} className="text-sky-100 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 text-center bg-slate-900">
              <div className="w-20 h-20 rounded-full mx-auto overflow-hidden border-2 border-sky-400 mb-3 shadow-md">
                <img
                  src={selectedVisitorForBadge.photoUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'}
                  alt={selectedVisitorForBadge.visitorName}
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-base font-bold text-white">{selectedVisitorForBadge.visitorName}</h2>
              <p className="text-xs text-sky-400 font-medium">{selectedVisitorForBadge.relation} of {selectedVisitorForBadge.studentName}</p>
              
              <div className="mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 text-left text-xs space-y-1 text-slate-300">
                <p>Host Room: <strong>{selectedVisitorForBadge.studentRoom}</strong></p>
                <p>Verified ID: <strong>{selectedVisitorForBadge.visitorIdNumber}</strong></p>
                <p>Date: <strong>{selectedVisitorForBadge.visitDate}</strong></p>
                <p>Authorized by: <strong className="text-emerald-400">Security Gate #1</strong></p>
              </div>
            </div>

            <div className="p-4 bg-slate-950 border-t border-slate-800">
              <button
                onClick={() => {
                  window.print();
                }}
                className="w-full py-2 px-3 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                Print Visitor Badge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
