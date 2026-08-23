import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  MessDayMenu,
  MessRebate,
  MessFeedback
} from '../../types';
import {
  createMessRebate,
  submitMessFeedback,
  updateMessMenu
} from '../../services/db';
import {
  UtensilsCrossed,
  Leaf,
  Calendar,
  Sparkles,
  Star,
  Plus,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Heart,
  Droplets,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface MessManagementViewProps {
  menus: MessDayMenu[];
  rebates: MessRebate[];
  feedbacks: MessFeedback[];
}

export const MessManagementView: React.FC<MessManagementViewProps> = ({
  menus,
  rebates,
  feedbacks
}) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'student';
  const isMessStaff = role === 'mess';
  const isWardenOrAdmin = role === 'warden' || role === 'admin';

  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const activeMenu = menus.find(m => m.dayOfWeek === selectedDay) || menus[0];

  // Rebate Modal
  const [showRebateModal, setShowRebateModal] = useState<boolean>(false);
  const [fromDate, setFromDate] = useState<string>('2026-08-25');
  const [toDate, setToDate] = useState<string>('2026-08-27');
  const [totalDays, setTotalDays] = useState<number>(3);
  const [rebateReason, setRebateReason] = useState<string>('');

  // Feedback Modal
  const [showFeedbackModal, setShowFeedbackModal] = useState<boolean>(false);
  const [mealType, setMealType] = useState<MessFeedback['mealType']>('lunch');
  const [qualityRating, setQualityRating] = useState<number>(5);
  const [hygieneRating, setHygieneRating] = useState<number>(5);
  const [ecoRating, setEcoRating] = useState<number>(5);
  const [feedbackComments, setFeedbackComments] = useState<string>('');

  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const daysList = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleApplyRebate = async (e: React.FormEvent) => {
    e.preventDefault();
    const rebateAmount = totalDays * 8; // $8/day rebate
    const newRebate: MessRebate = {
      id: `reb_${Date.now()}`,
      studentId: currentUser?.id || 'usr_student_1',
      studentName: currentUser?.name || 'Resident Student',
      studentRollNo: currentUser?.rollNo || 'CSE2024-042',
      fromDate,
      toDate,
      totalDays,
      reason: rebateReason,
      status: 'approved', // Auto-credited
      rebateAmount,
      approvedBy: 'Chef Aravind Menon (Mess Manager)',
      createdAt: new Date().toISOString()
    };

    try {
      await createMessRebate(newRebate);
      confetti({ particleCount: 50, spread: 60 });
      setToast({
        text: `Mess Rebate applied for ${totalDays} days ($${rebateAmount} credited). Food waste reduced!`,
        type: 'success'
      });
      setShowRebateModal(false);
      setRebateReason('');
    } catch (err: any) {
      setToast({ text: err.message || 'Failed to submit rebate.', type: 'error' });
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newFeedback: MessFeedback = {
      id: `fb_${Date.now()}`,
      studentId: currentUser?.id || 'usr_student_1',
      studentName: currentUser?.name || 'Resident Student',
      date: new Date().toISOString().split('T')[0],
      mealType,
      foodQualityRating: qualityRating,
      hygieneRating,
      ecoFootprintRating: ecoRating,
      comments: feedbackComments,
      createdAt: new Date().toISOString()
    };

    try {
      await submitMessFeedback(newFeedback);
      setToast({ text: 'Thank you for rating today\'s farm-to-table meal!', type: 'success' });
      setShowFeedbackModal(false);
      setFeedbackComments('');
    } catch (err: any) {
      setToast({ text: err.message || 'Feedback error.', type: 'error' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded bg-teal-500/20 text-teal-400">
                <UtensilsCrossed className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-teal-400 uppercase tracking-wide">
                Organic & Zero-Waste Dining
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Mess Menu, Nutrition & Food Waste Prevention
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Farm-to-fork seasonal menus, dietary tags (vegan, diabetic-friendly), meal rebates, and hygiene logs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowRebateModal(true)}
              className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
            >
              <Leaf className="w-4 h-4" />
              Apply Mess Leave Rebate
            </button>
            <button
              onClick={() => setShowFeedbackModal(true)}
              className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              Rate Today's Meal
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

      {/* Weekday Selector Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {daysList.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
              selectedDay === day
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Daily Menu Grid */}
      {activeMenu && (
        <div className="space-y-4">
          <div className="bg-teal-950/30 border border-teal-800/40 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span className="text-xs font-semibold text-teal-200">
                Eco & Nutrition Highlight: {activeMenu.specialNutritionHighlight}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-teal-300">
              <Droplets className="w-3.5 h-3.5" />
              <span>Water conserved via bio-compost: <strong>{activeMenu.waterSavedFromCompostLitres} L</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Breakfast */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-sm font-bold text-white">Breakfast</h3>
                <span className="text-[11px] text-slate-400 font-mono">{activeMenu.breakfast.time}</span>
              </div>
              <div className="space-y-3">
                {activeMenu.breakfast.items.map((it, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-white leading-snug">{it.name}</h4>
                      <span className="text-[10px] font-mono text-emerald-400 shrink-0">{it.caloriesApprox} kcal</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">{it.description}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {it.dietary.map((d, di) => (
                        <span key={di} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-teal-300 font-semibold uppercase">
                          {d.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lunch */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-sm font-bold text-white">Lunch</h3>
                <span className="text-[11px] text-slate-400 font-mono">{activeMenu.lunch.time}</span>
              </div>
              <div className="space-y-3">
                {activeMenu.lunch.items.map((it, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-white leading-snug">{it.name}</h4>
                      <span className="text-[10px] font-mono text-emerald-400 shrink-0">{it.caloriesApprox} kcal</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">{it.description}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {it.dietary.map((d, di) => (
                        <span key={di} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-teal-300 font-semibold uppercase">
                          {d.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Snacks */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-sm font-bold text-white">Evening Snacks</h3>
                <span className="text-[11px] text-slate-400 font-mono">{activeMenu.snacks.time}</span>
              </div>
              <div className="space-y-3">
                {activeMenu.snacks.items.map((it, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-white leading-snug">{it.name}</h4>
                      <span className="text-[10px] font-mono text-emerald-400 shrink-0">{it.caloriesApprox} kcal</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">{it.description}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {it.dietary.map((d, di) => (
                        <span key={di} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-teal-300 font-semibold uppercase">
                          {d.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dinner */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h3 className="text-sm font-bold text-white">Dinner</h3>
                <span className="text-[11px] text-slate-400 font-mono">{activeMenu.dinner.time}</span>
              </div>
              <div className="space-y-3">
                {activeMenu.dinner.items.map((it, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-white leading-snug">{it.name}</h4>
                      <span className="text-[10px] font-mono text-emerald-400 shrink-0">{it.caloriesApprox} kcal</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-tight">{it.description}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {it.dietary.map((d, di) => (
                        <span key={di} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-teal-300 font-semibold uppercase">
                          {d.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rebates Ledger */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">Mess Rebate Requests (Zero Waste Reduction)</h3>
          </div>
          <span className="text-xs text-slate-400">Automatic credit per non-dining day</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                <th className="pb-2">Student</th>
                <th className="pb-2">Roll No</th>
                <th className="pb-2">From Date</th>
                <th className="pb-2">To Date</th>
                <th className="pb-2">Days</th>
                <th className="pb-2">Rebate Credit</th>
                <th className="pb-2">Reason</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {rebates.map((reb) => (
                <tr key={reb.id} className="hover:bg-slate-850/50">
                  <td className="py-2.5 font-semibold text-white">{reb.studentName}</td>
                  <td className="py-2.5 font-mono text-emerald-400">{reb.studentRollNo}</td>
                  <td className="py-2.5">{reb.fromDate}</td>
                  <td className="py-2.5">{reb.toDate}</td>
                  <td className="py-2.5 font-bold">{reb.totalDays} Days</td>
                  <td className="py-2.5 font-mono text-emerald-400 font-bold">${reb.rebateAmount}</td>
                  <td className="py-2.5 text-slate-400 truncate max-w-xs">{reb.reason}</td>
                  <td className="py-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {reb.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Rebate Modal */}
      {showRebateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowRebateModal(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Apply for Mess Fee Rebate</h3>
              <button onClick={() => setShowRebateModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-slate-400 mt-2 mb-4 leading-relaxed">
              Applying for mess rebate assists the kitchen chef in scaling down cooking portions to prevent cafeteria food waste.
            </p>

            <form onSubmit={handleApplyRebate} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">From Date</label>
                  <input
                    type="date"
                    required
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">To Date</label>
                  <input
                    type="date"
                    required
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Total Days of Absence</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={totalDays}
                  onChange={(e) => setTotalDays(Number(e.target.value))}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Reason (e.g. Leave / Conference / Home Visit)</label>
                <textarea
                  rows={2}
                  required
                  placeholder="State purpose of absence..."
                  value={rebateReason}
                  onChange={(e) => setRebateReason(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-slate-300">
                <span>Estimated Rebate Credit:</span>
                <span className="text-emerald-400 font-bold text-sm font-mono">${totalDays * 8} USD</span>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRebateModal(false)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg"
                >
                  Submit Rebate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Meal Rating Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowFeedbackModal(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Daily Mess & Hygiene Feedback</h3>
              <button onClick={() => setShowFeedbackModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFeedbackSubmit} className="space-y-4 pt-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Meal Evaluated</label>
                <select
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value as MessFeedback['mealType'])}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="snacks">Snacks</option>
                  <option value="dinner">Dinner</option>
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300 font-semibold">Taste & Nutritional Quality:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        onClick={() => setQualityRating(s)}
                        className={`w-5 h-5 cursor-pointer ${
                          s <= qualityRating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-300 font-semibold">Kitchen & Table Hygiene:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        onClick={() => setHygieneRating(s)}
                        className={`w-5 h-5 cursor-pointer ${
                          s <= hygieneRating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-300 font-semibold">Eco Compost & Waste Sorting:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        onClick={() => setEcoRating(s)}
                        className={`w-5 h-5 cursor-pointer ${
                          s <= ecoRating ? 'fill-emerald-400 text-emerald-400' : 'text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Suggestions for Chef & Team</label>
                <textarea
                  rows={2}
                  placeholder="Freshness of salad, spice levels, temperature..."
                  value={feedbackComments}
                  onChange={(e) => setFeedbackComments(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowFeedbackModal(false)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-teal-600 hover:bg-teal-500 text-white font-semibold rounded-lg"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
