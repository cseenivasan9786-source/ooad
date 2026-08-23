import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AccessibilityRequest, UserProfile } from '../../types';
import {
  createAccessibilityRequest,
  updateAccessibilityStatus
} from '../../services/db';
import {
  Accessibility,
  Plus,
  CheckCircle2,
  AlertTriangle,
  HeartHandshake,
  Eye,
  Volume2,
  ShieldAlert,
  Building2,
  UserCheck,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AccessibilityViewProps {
  requests: AccessibilityRequest[];
  users: UserProfile[];
}

export const AccessibilityView: React.FC<AccessibilityViewProps> = ({ requests, users }) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'student';
  const isWardenOrAdmin = role === 'warden' || role === 'admin';

  const [showRequestModal, setShowRequestModal] = useState<boolean>(false);
  const [requestType, setRequestType] = useState<AccessibilityRequest['requestType']>('ground_floor_allocation');
  const [urgency, setUrgency] = useState<AccessibilityRequest['urgency']>('important');
  const [description, setDescription] = useState<string>('');
  const [studentContact, setStudentContact] = useState<string>(currentUser?.phone || '+1 (555) 234-5678');

  // Review modal
  const [activeReqForAction, setActiveReqForAction] = useState<AccessibilityRequest | null>(null);
  const [actionPlan, setActionPlan] = useState<string>('');
  const [newStatus, setNewStatus] = useState<AccessibilityRequest['status']>('fulfilled');

  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    const newReqId = `ACC-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newReq: AccessibilityRequest = {
      id: `acc_${Date.now()}`,
      ticketId: newReqId,
      studentId: currentUser?.id || 'usr_student_1',
      studentName: currentUser?.name || 'Resident Student',
      studentRollNo: currentUser?.rollNo || 'CSE2024-042',
      studentContact,
      requestType,
      description,
      urgency,
      status: 'pending',
      assignedCoordinator: 'Dr. Robert Stone & Accessibility Cell',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    try {
      await createAccessibilityRequest(newReq);
      confetti({ particleCount: 50, spread: 60 });
      setToast({ text: `Accessibility Accommodation Request ${newReqId} lodged with Priority Cell.`, type: 'success' });
      setShowRequestModal(false);
      setDescription('');
    } catch (err: any) {
      setToast({ text: err.message || 'Failed to submit request.', type: 'error' });
    }
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReqForAction) return;

    try {
      await updateAccessibilityStatus(activeReqForAction.id, {
        status: newStatus,
        actionPlan: actionPlan || activeReqForAction.actionPlan,
        assignedCoordinator: currentUser?.name || 'Campus Welfare Team'
      });

      confetti({ particleCount: 50, spread: 60 });
      setToast({ text: `Accommodation ticket ${activeReqForAction.ticketId} updated to ${newStatus.toUpperCase()}!`, type: 'success' });
      setActiveReqForAction(null);
      setActionPlan('');
    } catch (err: any) {
      setToast({ text: err.message || 'Update failed.', type: 'error' });
    }
  };

  const getAccommodationIcon = (type: AccessibilityRequest['requestType']) => {
    switch (type) {
      case 'ground_floor_allocation':
        return <Building2 className="w-5 h-5 text-sky-400" />;
      case 'wheelchair_ramp_assist':
        return <Accessibility className="w-5 h-5 text-emerald-400" />;
      case 'tactile_braille_guide':
        return <Eye className="w-5 h-5 text-amber-400" />;
      case 'assistive_study_buddy':
        return <HeartHandshake className="w-5 h-5 text-pink-400" />;
      default:
        return <ShieldAlert className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded bg-sky-500/20 text-sky-400">
                <Accessibility className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-sky-400 uppercase tracking-wide">
                Inclusive Campus & Zero-Barrier Living
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Accessibility Accommodations & Support Desk
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Ground-floor allotments, universal design fixtures, assistive peer buddies, and medical refrigerator assistance.
            </p>
          </div>

          <button
            onClick={() => setShowRequestModal(true)}
            className="py-2.5 px-4 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Request Special Assistance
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

      {/* 4 Inclusivity Feature Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
          <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400 w-fit">
            <Accessibility className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Block C Horizon Wing</h3>
          <p className="text-xs text-slate-400">
            Ground-level zero barrier entrance, 1:12 ramp gradients, 36-inch wide doorways, and roll-in showers.
          </p>
        </div>

        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 w-fit">
            <Eye className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Tactile & Braille Wayfinding</h3>
          <p className="text-xs text-slate-400">
            High-contrast path guiding strips, audio lift annunciators, and embossed braille room numbering.
          </p>
        </div>

        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
          <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 w-fit">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Assistive Study Buddies</h3>
          <p className="text-xs text-slate-400">
            Peer support network pairing volunteers for library materials, cafeteria assistance, and lecture notes.
          </p>
        </div>

        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
          <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400 w-fit">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Emergency Evacuation Aid</h3>
          <p className="text-xs text-slate-400">
            Visual strobe alarms and priority warden evacuation roster for students requiring mobility assistance.
          </p>
        </div>
      </div>

      {/* Accommodation Requests Active Queue */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white">Active Accommodation & Assistance Tickets</h3>
            <p className="text-xs text-slate-400">Monitored by Hostel Warden & Campus Accessibility Officers</p>
          </div>
          <span className="text-xs text-sky-400 font-mono font-semibold">
            {requests.length} Registered Cases
          </span>
        </div>

        <div className="space-y-4">
          {requests.map((req) => (
            <div
              key={req.id}
              className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col md:flex-row md:items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-slate-850 border border-slate-800 shrink-0 mt-1">
                  {getAccommodationIcon(req.requestType)}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-sky-400">
                      {req.ticketId}
                    </span>
                    <span className="text-xs font-bold text-white capitalize">
                      {req.requestType.replace(/_/g, ' ')}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded uppercase tracking-wider ${
                        req.urgency === 'critical'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {req.urgency}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">{req.description}</p>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
                    <span>Resident: <strong className="text-slate-200">{req.studentName} ({req.studentRollNo})</strong></span>
                    <span>Contact: <strong className="text-slate-200">{req.studentContact}</strong></span>
                    <span>Coordinator: <strong className="text-emerald-400">{req.assignedCoordinator || 'Assigned'}</strong></span>
                  </div>

                  {req.actionPlan && (
                    <div className="mt-2 p-2.5 bg-emerald-950/40 rounded-lg border border-emerald-800/40 text-xs text-emerald-200">
                      <strong>Fulfilled Action Plan:</strong> {req.actionPlan}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end gap-2 shrink-0">
                <span
                  className={`text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    req.status === 'fulfilled'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : req.status === 'approved' || req.status === 'under_review'
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {req.status.replace('_', ' ')}
                </span>

                {isWardenOrAdmin && req.status !== 'fulfilled' && (
                  <button
                    onClick={() => {
                      setActiveReqForAction(req);
                      setActionPlan(req.actionPlan || '');
                    }}
                    className="py-1.5 px-3 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold transition-colors shadow-sm"
                  >
                    Update Action Plan
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lodge Request Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowRequestModal(false)} />
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Apply for Accessibility Accommodation</h3>
              <button onClick={() => setShowRequestModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitRequest} className="space-y-4 pt-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Accommodation Category</label>
                <select
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value as AccessibilityRequest['requestType'])}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                >
                  <option value="ground_floor_allocation">Ground Floor / Direct Level Room Allocation</option>
                  <option value="wheelchair_ramp_assist">Wheelchair Ramp & Motorized Clearance</option>
                  <option value="tactile_braille_guide">Tactile Signage & Visual Alarm Strobe</option>
                  <option value="assistive_study_buddy">Peer Study Buddy & Class Assistant</option>
                  <option value="medical_refrigerator_access">Medical / Insulin Refrigerator Storage</option>
                  <option value="emergency_evacuation_aid">Priority Emergency Evacuation Plan</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Urgency Tier</label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value as AccessibilityRequest['urgency'])}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                >
                  <option value="routine">Routine (Start of Semester adjustment)</option>
                  <option value="important">Important (Requires action within 48h)</option>
                  <option value="critical">Critical (Immediate physical safety / mobility)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Contact Phone / Emergency Line</label>
                <input
                  type="tel"
                  value={studentContact}
                  onChange={(e) => setStudentContact(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Detailed Description of Specific Needs</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Provide details about door widths, desk heights, dietary requirements, or buddy timing..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-lg shadow-sm"
                >
                  Submit Special Assistance Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Review Action Plan Modal */}
      {activeReqForAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setActiveReqForAction(null)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10 text-xs">
            <h3 className="text-base font-bold text-white mb-1">
              Review Accommodation: {activeReqForAction.ticketId}
            </h3>
            <p className="text-xs text-slate-400 mb-4">{activeReqForAction.studentName} ({activeReqForAction.studentRollNo})</p>

            <form onSubmit={handleUpdateStatus} className="space-y-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Status Update</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as AccessibilityRequest['status'])}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                >
                  <option value="under_review">Under Review / Sourcing Equipment</option>
                  <option value="approved">Approved & Scheduled</option>
                  <option value="fulfilled">Fulfilled / Installed</option>
                  <option value="declined">Declined with Alternative Option</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Action Plan & Accommodations Provided</label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Assigned ground floor Suite C-001 with wheelchair roll-in shower and assigned peer buddy..."
                  value={actionPlan}
                  onChange={(e) => setActionPlan(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setActiveReqForAction(null)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-lg"
                >
                  Save Action Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
