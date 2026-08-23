import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { SustainabilityMetric, WingEcoScore } from '../../types';
import { logSustainabilityTelemetry } from '../../services/db';
import {
  Leaf,
  Sun,
  Droplets,
  Recycle,
  Trophy,
  Sparkles,
  Zap,
  TrendingDown,
  Plus,
  CheckCircle2,
  AlertTriangle,
  X,
  Gauge
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SustainabilityViewProps {
  metrics: SustainabilityMetric[];
  ecoScores: WingEcoScore[];
}

export const SustainabilityView: React.FC<SustainabilityViewProps> = ({
  metrics = [],
  ecoScores = []
}) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'student';
  const isStaff = role === 'admin' || role === 'maintenance' || role === 'warden';

  const [showLogModal, setShowLogModal] = useState<boolean>(false);
  const [selectedBlockId, setSelectedBlockId] = useState<string>('blk_a');
  const [electricityKwh, setElectricityKwh] = useState<number>(320);
  const [solarGeneratedKwh, setSolarGeneratedKwh] = useState<number>(280);
  const [waterConsumptionLitres, setWaterConsumptionLitres] = useState<number>(4100);
  const [rainwaterHarvestedLitres, setRainwaterHarvestedLitres] = useState<number>(2700);
  const [wasteCompostedKg, setWasteCompostedKg] = useState<number>(40);
  const [wasteRecycledKg, setWasteRecycledKg] = useState<number>(35);

  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const safeMetrics = Array.isArray(metrics) ? metrics : [];
  const safeEcoScores = Array.isArray(ecoScores) ? ecoScores : [];

  // Aggregated calculations
  const totalSolar = safeMetrics.reduce((acc, m) => acc + (m?.solarGeneratedKwh || 0), 0);
  const totalGrid = safeMetrics.reduce((acc, m) => acc + (m?.electricityKwh || 0), 0);
  const solarShare = totalGrid + totalSolar > 0 ? Math.round((totalSolar / (totalGrid + totalSolar)) * 100) : 0;

  const totalWater = safeMetrics.reduce((acc, m) => acc + (m?.waterConsumptionLitres || 0), 0);
  const totalRainwater = safeMetrics.reduce((acc, m) => acc + (m?.rainwaterHarvestedLitres || 0), 0);

  const totalCompost = safeMetrics.reduce((acc, m) => acc + (m?.wasteCompostedKg || 0), 0);
  const totalRecycled = safeMetrics.reduce((acc, m) => acc + (m?.wasteRecycledKg || 0), 0);
  const totalLandfill = safeMetrics.reduce((acc, m) => acc + (m?.wasteLandfillKg || 0), 0);
  const totalWaste = totalCompost + totalRecycled + totalLandfill;
  const diversionRate = totalWaste > 0 ? Math.round(((totalCompost + totalRecycled) / totalWaste) * 100) : 0;

  const totalCarbonOffset = safeMetrics.reduce((acc, m) => acc + (m?.carbonOffsetKg || 0), 0);

  const handleLogTelemetry = async (e: React.FormEvent) => {
    e.preventDefault();
    const carbonOffset = Math.round(solarGeneratedKwh * 0.7 + wasteCompostedKg * 1.2);
    const newMetric: SustainabilityMetric = {
      id: `sust_${Date.now()}`,
      timestamp: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0],
      blockId: selectedBlockId,
      blockName: selectedBlockId === 'blk_a' ? 'Block A - Green Oasis' : selectedBlockId === 'blk_c' ? 'Block C - Horizon' : 'Block B - Harmony',
      electricityKwh,
      solarGeneratedKwh,
      waterConsumptionLitres,
      rainwaterHarvestedLitres,
      wasteCompostedKg,
      wasteRecycledKg,
      wasteLandfillKg: 8,
      carbonOffsetKg: carbonOffset,
      greenPointsAwarded: Math.round(solarGeneratedKwh * 3 + rainwaterHarvestedLitres * 0.2)
    };

    try {
      await logSustainabilityTelemetry(newMetric);
      confetti({ particleCount: 60, spread: 70 });
      setToast({ text: 'Smart Meter telemetry logged & synchronized to Firestore!', type: 'success' });
      setShowLogModal(false);
    } catch (err: any) {
      setToast({ text: err.message || 'Logging error.', type: 'error' });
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
                <Leaf className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                Zero-Carbon & Circular Campus Vision
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Sustainability Tracking & Green Campus Gamification
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Live smart metering for solar generation, rainwater harvesting, compost diversion, and inter-wing leaderboard.
            </p>
          </div>

          <button
            onClick={() => setShowLogModal(true)}
            className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Log Eco-Reading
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

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Solar Power */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Solar Power Share</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Sun className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-bold text-white">{totalSolar}</span>
            <span className="text-xs text-amber-400 font-semibold ml-1.5">kWh generated</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-amber-400 h-full rounded-full" style={{ width: `${solarShare}%` }}></div>
          </div>
          <p className="text-[11px] text-slate-400 flex justify-between">
            <span>Rooftop Arrays: 4 Wings</span>
            <span className="text-amber-400 font-semibold">{solarShare}% Clean</span>
          </p>
        </div>

        {/* Rainwater Harvesting */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Rainwater Harvested</span>
            <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
              <Droplets className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-bold text-white">{(totalRainwater / 1000).toFixed(1)}k</span>
            <span className="text-xs text-sky-400 font-semibold ml-1.5">Litres Captured</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-sky-400 h-full rounded-full" style={{ width: '68%' }}></div>
          </div>
          <p className="text-[11px] text-slate-400 flex justify-between">
            <span>Greywater Filter Active</span>
            <span className="text-sky-400 font-semibold">100% Recycled</span>
          </p>
        </div>

        {/* Waste Diversion */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Landfill Diversion</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Recycle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-bold text-white">{diversionRate}%</span>
            <span className="text-xs text-emerald-400 font-semibold ml-1.5">Zero Waste</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${diversionRate}%` }}></div>
          </div>
          <p className="text-[11px] text-slate-400 flex justify-between">
            <span>Compost: {totalCompost} kg</span>
            <span className="text-emerald-400 font-semibold">Recycled: {totalRecycled} kg</span>
          </p>
        </div>

        {/* Carbon Offset */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">CO2 Emissions Offset</span>
            <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-bold text-white">{totalCarbonOffset}</span>
            <span className="text-xs text-teal-400 font-semibold ml-1.5">kg CO2 avoided</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-teal-400 h-full rounded-full" style={{ width: '85%' }}></div>
          </div>
          <p className="text-[11px] text-slate-400 flex justify-between">
            <span>Trees Equivalent:</span>
            <span className="text-teal-400 font-semibold">28 Mature Trees 🌲</span>
          </p>
        </div>
      </div>

      {/* Inter-Wing Green Challenge Leaderboard */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Inter-Wing Green Challenge Leaderboard</h3>
              <p className="text-xs text-slate-400">Resident points awarded for energy conservation, food composting & smart metering</p>
            </div>
          </div>
          <span className="text-xs text-amber-400 font-semibold">
            Term 1 Cup Active 🏆
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ecoScores.map((score, idx) => (
            <div
              key={score.blockId}
              className={`p-5 rounded-2xl border flex flex-col justify-between ${
                idx === 0
                  ? 'bg-amber-950/30 border-amber-500/50 shadow-md'
                  : 'bg-slate-950 border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                    idx === 0 ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}>
                    #{score.rank}
                  </span>
                  <span className="text-xs font-bold text-emerald-400">{score.badge}</span>
                </div>

                <h4 className="text-sm font-bold text-white">{score.blockName}</h4>

                <div className="mt-3 space-y-1.5 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Energy Saved:</span>
                    <span className="font-semibold text-amber-400">+{score.energySavedPercent}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Water Conserved:</span>
                    <span className="font-semibold text-sky-400">{score.waterConservationLitres.toLocaleString()} L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Diversion Rate:</span>
                    <span className="font-semibold text-emerald-400">{score.wasteDiversionRate}%</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Total Points</span>
                <span className="text-base font-bold text-white font-mono">{score.totalGreenPoints.toLocaleString()} pts</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Log Eco-Reading Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowLogModal(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Log Smart Meter Telemetry</h3>
              <button onClick={() => setShowLogModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleLogTelemetry} className="space-y-3.5 pt-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Hostel Wing</label>
                <select
                  value={selectedBlockId}
                  onChange={(e) => setSelectedBlockId(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                >
                  <option value="blk_a">Block A - Green Oasis (Eco-Wing)</option>
                  <option value="blk_b">Block B - Harmony (Silent Study)</option>
                  <option value="blk_c">Block C - Horizon (Accessible Wing)</option>
                  <option value="blk_d">Block D - Pioneer (PG Wing)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Solar Produced (kWh)</label>
                  <input
                    type="number"
                    value={solarGeneratedKwh}
                    onChange={(e) => setSolarGeneratedKwh(Number(e.target.value))}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Grid Power (kWh)</label>
                  <input
                    type="number"
                    value={electricityKwh}
                    onChange={(e) => setElectricityKwh(Number(e.target.value))}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Rainwater Harvested (L)</label>
                  <input
                    type="number"
                    value={rainwaterHarvestedLitres}
                    onChange={(e) => setRainwaterHarvestedLitres(Number(e.target.value))}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Waste Composted (kg)</label>
                  <input
                    type="number"
                    value={wasteCompostedKg}
                    onChange={(e) => setWasteCompostedKg(Number(e.target.value))}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg shadow-sm"
                >
                  Save Telemetry Reading
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
