import React, { useState } from 'react';
import {
  HostelBlock,
  Room,
  RoomAllocation,
  GatePass,
  AttendanceRecord,
  Complaint,
  FeeInvoice,
  SustainabilityMetric,
  WingEcoScore
} from '../../types';
import {
  BarChart3,
  TrendingUp,
  Download,
  Printer,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  Building,
  CreditCard,
  Wrench,
  Leaf,
  Users
} from 'lucide-react';

interface ReportsViewProps {
  blocks: HostelBlock[];
  rooms: Room[];
  allocations: RoomAllocation[];
  gatePasses: GatePass[];
  attendance: AttendanceRecord[];
  complaints: Complaint[];
  fees: FeeInvoice[];
  metrics: SustainabilityMetric[];
  ecoScores: WingEcoScore[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  blocks = [],
  rooms = [],
  allocations = [],
  gatePasses = [],
  attendance = [],
  complaints = [],
  fees = [],
  metrics = [],
  ecoScores = []
}) => {
  const [reportType, setReportType] = useState<'occupancy' | 'complaints' | 'financial' | 'sustainability'>('occupancy');

  const safeRooms = Array.isArray(rooms) ? rooms : [];
  const safeFees = Array.isArray(fees) ? fees : [];
  const safeComplaints = Array.isArray(complaints) ? complaints : [];
  const safeMetrics = Array.isArray(metrics) ? metrics : [];
  const safeBlocks = Array.isArray(blocks) ? blocks : [];

  const totalBeds = safeRooms.reduce((acc, r) => acc + (r?.capacity || 0), 0);
  const occupiedBeds = safeRooms.reduce((acc, r) => acc + (r?.occupiedCount || 0), 0);
  const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;

  const totalFeesBilled = safeFees.reduce((acc, f) => acc + (f?.finalAmount || 0), 0);
  const totalFeesPaid = safeFees.reduce((acc, f) => acc + (f?.paidAmount || 0), 0);
  const collectionRate = totalFeesBilled > 0 ? Math.round((totalFeesPaid / totalFeesBilled) * 100) : 0;

  const resolvedComplaints = safeComplaints.filter(c => c?.status === 'resolved' || c?.status === 'closed').length;
  const resolutionSlaRate = safeComplaints.length > 0 ? Math.round((resolvedComplaints / safeComplaints.length) * 100) : 0;

  const handleExportCsv = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    
    if (reportType === 'occupancy') {
      csvContent += 'Block,Room,Floor,Capacity,Occupied,Status,Accessible\n';
      rooms.forEach(r => {
        csvContent += `${r.blockName},${r.roomNumber},${r.floor},${r.capacity},${r.occupiedCount},${r.status},${r.isAccessible}\n`;
      });
    } else if (reportType === 'financial') {
      csvContent += 'InvoiceNumber,Student,RollNo,Room,Semester,Total,Paid,Status,DueDate\n';
      fees.forEach(f => {
        csvContent += `${f.invoiceNumber},${f.studentName},${f.studentRollNo},${f.roomNumber},${f.semester},${f.totalAmount},${f.paidAmount},${f.status},${f.dueDate}\n`;
      });
    } else if (reportType === 'complaints') {
      csvContent += 'TicketNumber,Title,Category,Priority,Room,Student,Status,AssignedTo\n';
      complaints.forEach(c => {
        csvContent += `${c.ticketNumber},"${c.title}",${c.category},${c.priority},${c.roomNumber},${c.studentName},${c.status},${c.assignedTo || 'N/A'}\n`;
      });
    } else {
      csvContent += 'Date,Block,Solar_kWh,Grid_kWh,Water_L,Compost_kg,CarbonOffset_kg\n';
      metrics.forEach(m => {
        csvContent += `${m.date},${m.blockName},${m.solarGeneratedKwh},${m.electricityKwh},${m.waterConsumptionLitres},${m.wasteCompostedKg},${m.carbonOffsetKg}\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `EcoHostel_${reportType}_Report_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded bg-emerald-500/20 text-emerald-400">
                <BarChart3 className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                Campus Intelligence & Auditing
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Reports, Audit Ledgers & Analytical Charts
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Executive hostel reporting, SLA turnaround tracking, fee collection efficiency, and carbon accounting.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCsv}
              className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Export CSV Dataset
            </button>
            <button
              onClick={() => window.print()}
              className="py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print Audit PDF
            </button>
          </div>
        </div>
      </div>

      {/* 4 Summary Kpis */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold">Campus Occupancy</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{occupancyRate}%</span>
            <span className="text-xs text-emerald-400 font-semibold">({occupiedBeds}/{totalBeds} Beds)</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${occupancyRate}%` }}></div>
          </div>
        </div>

        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold">Fee Collection Rate</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{collectionRate}%</span>
            <span className="text-xs text-emerald-400 font-semibold">${totalFeesPaid.toLocaleString()} USD</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-sky-500 h-full rounded-full" style={{ width: `${collectionRate}%` }}></div>
          </div>
        </div>

        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold">Maintenance SLA Rate</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">{resolutionSlaRate}%</span>
            <span className="text-xs text-amber-400 font-semibold">({resolvedComplaints} of {complaints.length} Fixed)</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: `${resolutionSlaRate}%` }}></div>
          </div>
        </div>

        <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
          <span className="text-xs text-slate-400 font-semibold">Total Carbon Offset</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">
              {metrics.reduce((acc, m) => acc + m.carbonOffsetKg, 0)} kg
            </span>
            <span className="text-xs text-teal-400 font-semibold">CO2 avoided</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-teal-500 h-full rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>
      </div>

      {/* Report Switcher Tabs */}
      <div className="flex space-x-2 border-b border-slate-800 pb-2">
        {[
          { id: 'occupancy', label: 'Wing Occupancy Breakdown', icon: Building },
          { id: 'financial', label: 'Fee Revenue Ledger', icon: CreditCard },
          { id: 'complaints', label: 'Facilities Maintenance Audit', icon: Wrench },
          { id: 'sustainability', label: 'Carbon & Eco-Audit Logs', icon: Leaf }
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setReportType(t.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                reportType === t.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Occupancy breakdown */}
      {reportType === 'occupancy' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white">Wing-by-Wing Capacity & Accessibility Audit</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {blocks.map((b) => {
              const bRooms = rooms.filter(r => r.blockId === b.id);
              const bCap = bRooms.reduce((acc, r) => acc + r.capacity, 0);
              const bOcc = bRooms.reduce((acc, r) => acc + r.occupiedCount, 0);
              const bPct = bCap > 0 ? Math.round((bOcc / bCap) * 100) : 0;

              return (
                <div key={b.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-white">{b.name}</span>
                    <span className="text-xs font-mono font-bold text-emerald-400">{bPct}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${bPct}%` }}></div>
                  </div>
                  <div className="text-[11px] text-slate-400 flex justify-between">
                    <span>{bOcc} of {bCap} Beds Filled</span>
                    <span>{b.isAccessibleWing ? 'Universal Wing' : 'Standard'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Financial Ledger */}
      {reportType === 'financial' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white">Semester Financial Accounting & Receipts</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="pb-2">Invoice #</th>
                  <th className="pb-2">Resident</th>
                  <th className="pb-2">Room</th>
                  <th className="pb-2">Semester</th>
                  <th className="pb-2">Billed</th>
                  <th className="pb-2">Subsidy</th>
                  <th className="pb-2">Net Payable</th>
                  <th className="pb-2">Paid</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {fees.map((f) => (
                  <tr key={f.id} className="hover:bg-slate-850/50">
                    <td className="py-2.5 font-mono font-bold text-white">{f.invoiceNumber}</td>
                    <td className="py-2.5">{f.studentName} ({f.studentRollNo})</td>
                    <td className="py-2.5">{f.roomNumber}</td>
                    <td className="py-2.5">{f.semester}</td>
                    <td className="py-2.5 font-mono">${f.totalAmount}</td>
                    <td className="py-2.5 font-mono text-emerald-400">-${f.discountOrSubsidy}</td>
                    <td className="py-2.5 font-mono font-bold text-white">${f.finalAmount}</td>
                    <td className="py-2.5 font-mono text-emerald-400">${f.paidAmount}</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                        f.status === 'paid' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                      }`}>
                        {f.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Complaints Audit */}
      {reportType === 'complaints' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white">Maintenance Work Order Resolutions</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="pb-2">Ticket #</th>
                  <th className="pb-2">Title</th>
                  <th className="pb-2">Category</th>
                  <th className="pb-2">Priority</th>
                  <th className="pb-2">Location</th>
                  <th className="pb-2">Technician</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {complaints.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-850/50">
                    <td className="py-2.5 font-mono font-bold text-white">{c.ticketNumber}</td>
                    <td className="py-2.5 font-semibold text-slate-200">{c.title}</td>
                    <td className="py-2.5 capitalize">{c.category.replace('_', ' ')}</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-semibold ${
                        c.priority === 'urgent_accessibility' ? 'bg-rose-500/20 text-rose-300' : 'bg-slate-800 text-slate-300'
                      }`}>
                        {c.priority.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-2.5">{c.roomNumber}</td>
                    <td className="py-2.5 text-emerald-400 font-semibold">{c.assignedTo || 'Unassigned'}</td>
                    <td className="py-2.5 capitalize">{c.status.replace('_', ' ')}</td>
                    <td className="py-2.5 font-bold text-amber-400">{c.rating ? `${c.rating} ★` : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Sustainability Logs */}
      {reportType === 'sustainability' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white">Smart Meter Raw Telemetry Feeds</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Wing</th>
                  <th className="pb-2">Solar Output (kWh)</th>
                  <th className="pb-2">Grid Power (kWh)</th>
                  <th className="pb-2">Water (L)</th>
                  <th className="pb-2">Rain Harvest (L)</th>
                  <th className="pb-2">Compost (kg)</th>
                  <th className="pb-2">Carbon Offset (kg)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {metrics.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-850/50 font-mono">
                    <td className="py-2.5 text-white">{m.date}</td>
                    <td className="py-2.5 font-sans font-semibold text-slate-200">{m.blockName}</td>
                    <td className="py-2.5 text-amber-400 font-bold">{m.solarGeneratedKwh}</td>
                    <td className="py-2.5 text-slate-300">{m.electricityKwh}</td>
                    <td className="py-2.5 text-slate-300">{m.waterConsumptionLitres}</td>
                    <td className="py-2.5 text-sky-400 font-bold">{m.rainwaterHarvestedLitres}</td>
                    <td className="py-2.5 text-emerald-400 font-bold">{m.wasteCompostedKg}</td>
                    <td className="py-2.5 text-teal-400 font-bold">{m.carbonOffsetKg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
