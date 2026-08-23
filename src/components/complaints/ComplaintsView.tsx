import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Complaint, UserProfile } from '../../types';
import {
  createComplaint,
  updateComplaintStatus,
  uploadFileToCloudStorage
} from '../../services/db';
import {
  Wrench,
  Plus,
  UploadCloud,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Accessibility,
  Star,
  User,
  X,
  Filter,
  Search
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ComplaintsViewProps {
  complaints: Complaint[];
  users: UserProfile[];
}

export const ComplaintsView: React.FC<ComplaintsViewProps> = ({ complaints, users }) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'student';
  const isMaintenanceStaff = role === 'maintenance';
  const isWardenOrAdmin = role === 'warden' || role === 'admin';

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Lodge complaint modal
  const [showLodgeModal, setShowLodgeModal] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [category, setCategory] = useState<Complaint['category']>('plumbing');
  const [priority, setPriority] = useState<Complaint['priority']>('medium');
  const [roomNumber, setRoomNumber] = useState<string>(currentUser?.roomNumber || 'A-102');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);

  // Technician resolution modal
  const [activeTicketForResolution, setActiveTicketForResolution] = useState<Complaint | null>(null);
  const [staffNotes, setStaffNotes] = useState<string>('');
  const [resolutionProofFile, setResolutionProofFile] = useState<File | null>(null);
  const [resolutionProofPreview, setResolutionProofPreview] = useState<string | null>(null);

  // Rating modal for student
  const [activeTicketForRating, setActiveTicketForRating] = useState<Complaint | null>(null);
  const [ratingVal, setRatingVal] = useState<number>(5);
  const [ratingFeedback, setRatingFeedback] = useState<string>('');

  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Filtered complaints
  const filtered = complaints.filter((c) => {
    if (selectedCategory !== 'all' && c.category !== selectedCategory) return false;
    if (selectedStatus !== 'all' && c.status !== selectedStatus) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = c.title.toLowerCase().includes(q);
      const matchTicket = c.ticketNumber.toLowerCase().includes(q);
      const matchRoom = c.roomNumber.toLowerCase().includes(q);
      if (!matchTitle && !matchTicket && !matchRoom) return false;
    }
    return true;
  });

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleResolutionImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setResolutionProofFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setResolutionProofPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitComplaint = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    try {
      let finalImageUrl = imagePreview || undefined;

      if (imageFile) {
        const path = `complaints/${Date.now()}_${imageFile.name}`;
        finalImageUrl = await uploadFileToCloudStorage(imageFile, path);
      }

      const newTicketNumber = `TKT-2026-${Math.floor(100 + Math.random() * 900)}`;
      const newComplaint: Complaint = {
        id: `cmp_${Date.now()}`,
        ticketNumber: newTicketNumber,
        studentId: currentUser?.id || 'usr_student_1',
        studentName: currentUser?.name || 'Resident Student',
        studentRollNo: currentUser?.rollNo || 'CSE2024-042',
        blockName: 'Block A - Green Oasis',
        roomNumber: roomNumber || 'A-102',
        category,
        priority,
        title,
        description,
        imageUrl: finalImageUrl,
        status: 'submitted',
        assignedTo: 'Tom Bradley (Lead Facilities Tech)',
        assignedStaffId: 'usr_maint_1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await createComplaint(newComplaint);
      confetti({ particleCount: 50, spread: 60 });
      setToast({ text: `Ticket ${newTicketNumber} created and dispatched to Facilities Staff.`, type: 'success' });
      setShowLodgeModal(false);
      setTitle('');
      setDescription('');
      setImageFile(null);
      setImagePreview(null);
    } catch (err: any) {
      setToast({ text: err.message || 'Failed to lodge complaint.', type: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleResolveTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicketForResolution) return;
    setUploading(true);

    try {
      let finalProofUrl = resolutionProofPreview || undefined;
      if (resolutionProofFile) {
        const path = `resolutions/${Date.now()}_${resolutionProofFile.name}`;
        finalProofUrl = await uploadFileToCloudStorage(resolutionProofFile, path);
      }

      await updateComplaintStatus(activeTicketForResolution.id, {
        status: 'resolved',
        staffNotes,
        resolutionImageUrl: finalProofUrl,
        resolvedAt: new Date().toISOString()
      });

      confetti({ particleCount: 60, spread: 70 });
      setToast({ text: `Ticket ${activeTicketForResolution.ticketNumber} marked as RESOLVED!`, type: 'success' });
      setActiveTicketForResolution(null);
      setStaffNotes('');
      setResolutionProofFile(null);
      setResolutionProofPreview(null);
    } catch (err: any) {
      setToast({ text: err.message || 'Resolution update failed.', type: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleStudentRating = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicketForRating) return;

    try {
      await updateComplaintStatus(activeTicketForRating.id, {
        rating: ratingVal,
        feedback: ratingFeedback,
        status: 'closed'
      });

      setToast({ text: 'Thank you! Your feedback has closed this ticket.', type: 'success' });
      setActiveTicketForRating(null);
      setRatingFeedback('');
    } catch (err: any) {
      setToast({ text: err.message || 'Failed to submit rating.', type: 'error' });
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
                <Wrench className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                Campus Maintenance & Facilities Dispatch
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Maintenance Tickets & Cloud Photographic Work Orders
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Photographic evidence upload via Cloud Storage, priority tagging, and SLA resolution tracking.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowLodgeModal(true)}
              className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Lodge New Maintenance Ticket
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

      {/* Filter & Search */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search tickets, room, category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-hidden focus:border-emerald-500 shrink-0"
          >
            <option value="all">All Categories</option>
            <option value="accessibility">Accessibility & Universal Design</option>
            <option value="plumbing">Plumbing & Greywater</option>
            <option value="electrical">Electrical & Solar Microgrid</option>
            <option value="wifi">Wi-Fi & Network</option>
            <option value="furniture">Furniture & Carpentry</option>
            <option value="cleanliness">Sanitation & Composting</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-hidden focus:border-emerald-500 shrink-0"
          >
            <option value="all">All Statuses</option>
            <option value="submitted">Submitted</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Tickets List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((ticket) => (
          <div
            key={ticket.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  {ticket.ticketNumber}
                </span>

                <span
                  className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    ticket.status === 'resolved' || ticket.status === 'closed'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : ticket.status === 'in_progress'
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {ticket.status.replace('_', ' ')}
                </span>
              </div>

              {ticket.priority === 'urgent_accessibility' && (
                <div className="p-2 rounded-lg bg-rose-950/60 border border-rose-800 text-rose-300 text-xs font-semibold flex items-center gap-1.5">
                  <Accessibility className="w-4 h-4 text-rose-400" />
                  Priority: Urgent Accessibility Repair
                </div>
              )}

              <div>
                <h3 className="text-sm font-bold text-white leading-snug">{ticket.title}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{ticket.description}</p>
              </div>

              {/* Photo Attachment Thumbnail (Cloud Storage) */}
              {ticket.imageUrl && (
                <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 max-h-40">
                  <img
                    src={ticket.imageUrl}
                    alt="Fault evidence"
                    className="w-full h-36 object-cover hover:scale-105 transition-transform"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] text-slate-300 font-mono">
                    Cloud Storage Photo
                  </span>
                </div>
              )}

              {/* Resolution Proof Photo if available */}
              {ticket.resolutionImageUrl && (
                <div className="p-3 bg-emerald-950/30 rounded-xl border border-emerald-800/50 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Technician Resolution Proof
                  </div>
                  <img
                    src={ticket.resolutionImageUrl}
                    alt="Proof of fix"
                    className="w-full h-28 object-cover rounded-lg border border-emerald-900"
                  />
                  {ticket.staffNotes && (
                    <p className="text-[11px] text-emerald-200/90 italic">"{ticket.staffNotes}"</p>
                  )}
                </div>
              )}

              <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 space-y-1">
                <div className="flex justify-between">
                  <span>Resident:</span>
                  <span className="text-slate-200">{ticket.studentName} ({ticket.roomNumber})</span>
                </div>
                <div className="flex justify-between">
                  <span>Assigned Staff:</span>
                  <span className="text-emerald-400 font-semibold">{ticket.assignedTo || 'Unassigned'}</span>
                </div>
                {ticket.rating && (
                  <div className="flex justify-between items-center text-amber-400 font-semibold">
                    <span>Resident Rating:</span>
                    <span className="flex items-center gap-0.5">
                      {Array.from({ length: ticket.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions for Maintenance Tech or Student */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex gap-2">
              {(isMaintenanceStaff || isWardenOrAdmin) && ticket.status !== 'resolved' && ticket.status !== 'closed' && (
                <button
                  onClick={() => setActiveTicketForResolution(ticket)}
                  className="w-full py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Complete & Upload Proof
                </button>
              )}

              {role === 'student' && ticket.status === 'resolved' && !ticket.rating && (
                <button
                  onClick={() => setActiveTicketForRating(ticket)}
                  className="w-full py-2 px-3 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Star className="w-3.5 h-3.5 fill-white" />
                  Rate Repair Quality
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Lodge Complaint Modal */}
      {showLodgeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowLodgeModal(false)} />
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Lodge Maintenance / Repair Ticket</h3>
              <button onClick={() => setShowLodgeModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitComplaint} className="space-y-4 text-xs pt-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Issue Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bathroom faucet leaking greywater / Solar heater valve stuck"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Complaint['category'])}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="accessibility">Accessibility Barrier / Ramp Repair</option>
                    <option value="plumbing">Plumbing & Water Fixture</option>
                    <option value="electrical">Electrical & Smart Lighting</option>
                    <option value="wifi">Wi-Fi & High Speed Fiber</option>
                    <option value="furniture">Furniture & Ergonomic Desk</option>
                    <option value="cleanliness">Sanitation & Waste Bin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as Complaint['priority'])}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  >
                    <option value="low">Low (Non-urgent)</option>
                    <option value="medium">Medium (Standard)</option>
                    <option value="high">High (Needs fast fix)</option>
                    <option value="urgent_accessibility">Urgent (Accessibility Safety)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Room Number / Location</label>
                <input
                  type="text"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe the defect, location, and any safety hazards..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              {/* Photo Upload Input */}
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Upload Photo Evidence (Stored on Firebase Cloud Storage)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="w-full text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-emerald-400 hover:file:bg-slate-700 cursor-pointer"
                />
                {imagePreview && (
                  <div className="mt-2 relative rounded-lg overflow-hidden border border-slate-700 w-24 h-24">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowLodgeModal(false)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold rounded-lg shadow-sm"
                >
                  {uploading ? 'Uploading to Cloud...' : 'Submit Work Order'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Technician Resolution Modal */}
      {activeTicketForResolution && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setActiveTicketForResolution(null)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10">
            <h3 className="text-base font-bold text-white mb-1">
              Resolve Ticket: {activeTicketForResolution.ticketNumber}
            </h3>
            <p className="text-xs text-slate-400 mb-4">{activeTicketForResolution.title}</p>

            <form onSubmit={handleResolveTicket} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Technician Repair Notes</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Parts replaced, calibration results, safety tests completed..."
                  value={staffNotes}
                  onChange={(e) => setStaffNotes(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Upload Resolution Photographic Proof (Cloud Storage)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleResolutionImageSelect}
                  className="w-full text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-emerald-400 hover:file:bg-slate-700 cursor-pointer"
                />
                {resolutionProofPreview && (
                  <div className="mt-2 relative rounded-lg overflow-hidden border border-slate-700 w-24 h-24">
                    <img src={resolutionProofPreview} alt="Resolution proof" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTicketForResolution(null)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold rounded-lg shadow-sm"
                >
                  {uploading ? 'Saving Proof...' : 'Mark as Fixed & Resolved'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Rating Modal */}
      {activeTicketForRating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setActiveTicketForRating(null)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10 text-center">
            <h3 className="text-base font-bold text-white mb-1">Rate Repair Service</h3>
            <p className="text-xs text-slate-400 mb-4">{activeTicketForRating.title}</p>

            <form onSubmit={handleStudentRating} className="space-y-4 text-xs">
              <div className="flex justify-center gap-2 py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRatingVal(star)}
                    className="p-1 text-2xl transition-transform hover:scale-125"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= ratingVal
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-600'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1 text-left">Comments & Feedback</label>
                <textarea
                  rows={2}
                  placeholder="Was the technician courteous and prompt? Is everything working properly?"
                  value={ratingFeedback}
                  onChange={(e) => setRatingFeedback(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTicketForRating(null)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Skip
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg shadow-sm"
                >
                  Submit & Close Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
