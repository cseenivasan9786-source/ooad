import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FeeInvoice } from '../../types';
import { recordFeePayment } from '../../services/db';
import {
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  Receipt,
  Download,
  Printer,
  Sparkles,
  ShieldCheck,
  X,
  FileText,
  DollarSign
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FeeManagementViewProps {
  fees: FeeInvoice[];
}

export const FeeManagementView: React.FC<FeeManagementViewProps> = ({ fees = [] }) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'student';
  const isStaff = role === 'warden' || role === 'admin';

  const safeFees = Array.isArray(fees) ? fees : [];

  const [selectedInvoice, setSelectedInvoice] = useState<FeeInvoice | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<string>('Campus Green Pay');
  const [processing, setProcessing] = useState<boolean>(false);

  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handlePayInvoice = async (invoice: FeeInvoice) => {
    setProcessing(true);
    try {
      const generatedTxn = `TXN_ECO_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
      await recordFeePayment(invoice.id, {
        paidAmount: invoice.finalAmount,
        paymentMethod,
        transactionId: generatedTxn,
        receiptUrl: `https://ecohostel.campus.edu/receipts/${generatedTxn}.pdf`
      });

      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 }
      });

      setToast({
        text: `Payment of $${invoice.finalAmount} completed! Receipt generated: ${generatedTxn}`,
        type: 'success'
      });

      setShowPaymentModal(false);
    } catch (err: any) {
      setToast({ text: err.message || 'Payment processing error.', type: 'error' });
    } finally {
      setProcessing(false);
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
                <CreditCard className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                Hostel Dues & Transparent Billing
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Hostel Fees, Subsidies & Digital Receipts
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Itemized room rent, zero-waste mess dues, eco-infrastructure funds, and instant printable payment receipts.
            </p>
          </div>

          <div className="px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-right">
            <span className="text-[10px] text-slate-400 uppercase block">Total Fees Managed</span>
            <span className="text-base font-bold text-emerald-400 font-mono">
              ${safeFees.reduce((acc, f) => acc + (f?.finalAmount || 0), 0).toLocaleString()} USD
            </span>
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

      {/* Invoices List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {fees.map((inv) => {
          const isPaid = inv.status === 'paid';
          const isPartial = inv.status === 'partial';

          return (
            <div
              key={inv.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {inv.invoiceNumber}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                      isPaid
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : isPartial
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    {inv.status}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white">{inv.studentName}</h3>
                <p className="text-xs text-slate-400 font-mono">
                  {inv.studentRollNo} • Room {inv.roomNumber} ({inv.semester})
                </p>

                {/* Line Items Preview */}
                <div className="mt-3 p-3 bg-slate-950 rounded-xl border border-slate-800/80 space-y-1.5 text-xs">
                  {inv.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-slate-400">
                      <span className="truncate max-w-[170px]">{item.name}</span>
                      <span className="text-slate-200 font-mono">${item.amount}</span>
                    </div>
                  ))}

                  {inv.discountOrSubsidy > 0 && (
                    <div className="flex justify-between text-emerald-400 font-semibold pt-1 border-t border-slate-800">
                      <span>Accessibility / Eco Grant:</span>
                      <span>-${inv.discountOrSubsidy}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-white font-bold pt-1.5 border-t border-slate-800 text-sm">
                    <span>Final Payable:</span>
                    <span className="text-emerald-400 font-mono">${inv.finalAmount}</span>
                  </div>
                </div>

                <div className="mt-3 text-[11px] text-slate-400 flex justify-between">
                  <span>Due: {inv.dueDate}</span>
                  <span>Paid: <strong className="text-slate-200">${inv.paidAmount}</strong></span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex gap-2">
                <button
                  onClick={() => setSelectedInvoice(inv)}
                  className="flex-1 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Receipt className="w-3.5 h-3.5 text-emerald-400" />
                  View Printable Receipt
                </button>

                {!isPaid && (
                  <button
                    onClick={() => {
                      setSelectedInvoice(inv);
                      setShowPaymentModal(true);
                    }}
                    className="py-2 px-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm transition-colors"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    Pay Now
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment Checkout Modal */}
      {showPaymentModal && selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowPaymentModal(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10">
            <h3 className="text-base font-bold text-white mb-1">
              Hostel Payment Portal: {selectedInvoice.invoiceNumber}
            </h3>
            <p className="text-xs text-slate-400 mb-4">{selectedInvoice.semester}</p>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 mb-4 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Student:</span>
                <span className="font-semibold text-white">{selectedInvoice.studentName} ({selectedInvoice.studentRollNo})</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Total Semester Bill:</span>
                <span className="text-white">${selectedInvoice.totalAmount}</span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>Subsidies Applied:</span>
                <span>-${selectedInvoice.discountOrSubsidy}</span>
              </div>
              <div className="flex justify-between text-white font-bold pt-2 border-t border-slate-800 text-sm">
                <span>Amount Due Now:</span>
                <span className="text-emerald-400 font-mono">${selectedInvoice.finalAmount - selectedInvoice.paidAmount}</span>
              </div>
            </div>

            <div className="space-y-3 text-xs mb-4">
              <label className="block text-slate-300 font-semibold">Select Secure Gateway Method</label>
              <div className="space-y-2">
                {[
                  { id: 'Campus Green Pay', name: 'Campus Cloud Green Pay (0% Surcharge)' },
                  { id: 'Stripe Student Cloud', name: 'Stripe Cloud Debit / Credit Card' },
                  { id: 'University Direct EFT', name: 'University Direct Wire Transfer' }
                ].map((m) => (
                  <label
                    key={m.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer ${
                      paymentMethod === m.id
                        ? 'bg-emerald-950/40 border-emerald-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={m.id}
                      checked={paymentMethod === m.id}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="text-emerald-600 focus:ring-emerald-500"
                    />
                    <span>{m.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => handlePayInvoice(selectedInvoice)}
                disabled={processing}
                className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold rounded-lg text-xs flex items-center gap-1.5 shadow-sm"
              >
                <ShieldCheck className="w-4 h-4" />
                {processing ? 'Authorizing Payment...' : `Confirm Pay $${selectedInvoice.finalAmount}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Receipt Modal */}
      {selectedInvoice && !showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setSelectedInvoice(null)} />
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden z-10 text-xs">
            {/* Header banner */}
            <div className="p-5 bg-emerald-800 text-white flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold">EcoHostel Official Tax Receipt</h2>
                <p className="text-[10px] text-emerald-200">Inclusive & Sustainable University Living</p>
              </div>
              <button onClick={() => setSelectedInvoice(null)} className="text-emerald-200 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Receipt Body */}
            <div className="p-6 space-y-4 bg-slate-900 text-slate-300">
              <div className="flex justify-between border-b border-slate-800 pb-3">
                <div>
                  <p className="text-slate-400">Invoice No:</p>
                  <p className="font-mono font-bold text-white text-sm">{selectedInvoice.invoiceNumber}</p>
                  <p className="text-slate-400 mt-1">Transaction ID:</p>
                  <p className="font-mono text-emerald-400">{selectedInvoice.transactionId || 'PENDING_SETTLEMENT'}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-400">Date Issued:</p>
                  <p className="text-white font-semibold">{selectedInvoice.paymentDate || selectedInvoice.dueDate}</p>
                  <p className="text-slate-400 mt-1">Payment Status:</p>
                  <p className="font-bold text-emerald-400 uppercase">{selectedInvoice.status}</p>
                </div>
              </div>

              {/* Student details */}
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <p className="text-slate-400 font-semibold mb-1">Student Particulars:</p>
                <div className="grid grid-cols-2 gap-2 text-slate-300">
                  <p>Name: <strong className="text-white">{selectedInvoice.studentName}</strong></p>
                  <p>Roll No: <strong className="text-emerald-400 font-mono">{selectedInvoice.studentRollNo}</strong></p>
                  <p>Room: <strong>{selectedInvoice.roomNumber}</strong></p>
                  <p>Semester: <strong>{selectedInvoice.semester}</strong></p>
                </div>
              </div>

              {/* Itemized Table */}
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                    <th className="pb-1">Fee Description</th>
                    <th className="pb-1 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {selectedInvoice.items.map((it, idx) => (
                    <tr key={idx}>
                      <td className="py-2 text-slate-300">{it.name}</td>
                      <td className="py-2 text-right font-mono text-white">${it.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                  {selectedInvoice.discountOrSubsidy > 0 && (
                    <tr className="text-emerald-400 font-semibold">
                      <td className="py-2">Universal Living / Eco Subsidy</td>
                      <td className="py-2 text-right font-mono">-${selectedInvoice.discountOrSubsidy.toFixed(2)}</td>
                    </tr>
                  )}
                  <tr className="border-t-2 border-slate-700 text-sm font-bold text-white">
                    <td className="pt-2">Total Amount Paid:</td>
                    <td className="pt-2 text-right font-mono text-emerald-400">${selectedInvoice.paidAmount.toFixed(2)} USD</td>
                  </tr>
                </tbody>
              </table>

              <p className="text-[10px] text-slate-400 text-center italic pt-2">
                This is a computer generated verifiable receipt stored permanently on Firebase Firestore.
              </p>
            </div>

            {/* Print Footer */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end gap-2">
              <button
                onClick={() => setSelectedInvoice(null)}
                className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm"
              >
                <Printer className="w-4 h-4" />
                Print / Save PDF Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
