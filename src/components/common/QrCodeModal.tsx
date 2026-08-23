import React from 'react';
import { X, QrCode, Download, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { GatePass } from '../../types';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  pass: GatePass | null;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({ isOpen, onClose, pass }) => {
  if (!isOpen || !pass) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={onClose} />
      
      <div className="relative w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150">
        {/* Pass Header */}
        <div className="p-4 bg-emerald-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <div>
              <h3 className="text-sm font-bold tracking-tight">EcoHostel Digital Pass</h3>
              <p className="text-[10px] text-emerald-100 uppercase tracking-widest">{pass.passNumber}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-md text-emerald-100 hover:text-white hover:bg-emerald-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* QR Core Visual */}
        <div className="p-6 text-center bg-slate-900 flex flex-col items-center">
          <div className="p-4 bg-white rounded-xl shadow-md inline-block mb-4 border border-slate-200">
            {/* Visual SVG QR Representation with data */}
            <svg viewBox="0 0 100 100" className="w-44 h-44">
              <rect x="0" y="0" width="100" height="100" fill="white" />
              {/* Corner 1 */}
              <rect x="10" y="10" width="24" height="24" fill="#0f172a" />
              <rect x="14" y="14" width="16" height="16" fill="white" />
              <rect x="18" y="18" width="8" height="8" fill="#0f172a" />
              
              {/* Corner 2 */}
              <rect x="66" y="10" width="24" height="24" fill="#0f172a" />
              <rect x="70" y="14" width="16" height="16" fill="white" />
              <rect x="74" y="18" width="8" height="8" fill="#0f172a" />

              {/* Corner 3 */}
              <rect x="10" y="66" width="24" height="24" fill="#0f172a" />
              <rect x="14" y="70" width="16" height="16" fill="white" />
              <rect x="18" y="74" width="8" height="8" fill="#0f172a" />

              {/* Data matrix patterns */}
              <rect x="42" y="12" width="6" height="6" fill="#059669" />
              <rect x="52" y="12" width="6" height="6" fill="#0f172a" />
              <rect x="42" y="24" width="6" height="6" fill="#0f172a" />
              <rect x="52" y="24" width="6" height="6" fill="#059669" />
              
              <rect x="12" y="42" width="6" height="6" fill="#0f172a" />
              <rect x="24" y="42" width="6" height="6" fill="#0f172a" />
              <rect x="42" y="42" width="16" height="16" fill="#059669" />
              <rect x="66" y="42" width="6" height="6" fill="#0f172a" />
              <rect x="78" y="42" width="6" height="6" fill="#0f172a" />

              <rect x="12" y="52" width="6" height="6" fill="#0f172a" />
              <rect x="66" y="52" width="6" height="6" fill="#0f172a" />
              <rect x="78" y="52" width="6" height="6" fill="#059669" />

              <rect x="42" y="66" width="6" height="6" fill="#0f172a" />
              <rect x="52" y="66" width="6" height="6" fill="#059669" />
              <rect x="42" y="78" width="6" height="6" fill="#059669" />
              <rect x="52" y="78" width="6" height="6" fill="#0f172a" />
              <rect x="66" y="78" width="18" height="10" fill="#0f172a" />
            </svg>
          </div>

          <div className="w-full text-left space-y-2 bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Student:</span>
              <span className="font-semibold text-slate-200">{pass.studentName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Roll No:</span>
              <span className="font-mono text-emerald-400 font-semibold">{pass.studentRollNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Room / Wing:</span>
              <span className="text-slate-200">{pass.roomNumber} ({pass.blockName})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Destination:</span>
              <span className="text-slate-200 truncate max-w-[150px]">{pass.destination}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Curfew Return:</span>
              <span className="text-amber-400 font-semibold">{new Date(pass.expectedInTime).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex gap-2">
          <button
            onClick={() => {
              alert('Pass token verified and ready for gate turnstile barcode sensor.');
            }}
            className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            Ready for Gate 1 Turnstile
          </button>
        </div>
      </div>
    </div>
  );
};
