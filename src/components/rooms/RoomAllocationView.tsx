import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  HostelBlock,
  Room,
  RoomAllocation,
  UserProfile
} from '../../types';
import { allocateRoom, updateAllocationStatus, updateStudentApprovalStatus } from '../../services/db';
import {
  BedDouble,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Accessibility,
  Sun,
  Shield,
  Layers,
  Sparkles,
  UserPlus,
  ArrowRightLeft,
  X,
  Check,
  GraduationCap,
  Clock,
  UserCheck,
  UserX
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RoomAllocationViewProps {
  blocks: HostelBlock[];
  rooms: Room[];
  allocations: RoomAllocation[];
  users: UserProfile[];
}

export const RoomAllocationView: React.FC<RoomAllocationViewProps> = ({
  blocks,
  rooms,
  allocations,
  users
}) => {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'student';
  const isStaff = role === 'warden' || role === 'admin';

  const [selectedBlock, setSelectedBlock] = useState<string>('all');
  const [selectedFloor, setSelectedFloor] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [accessibleOnly, setAccessibleOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [showAllocateModal, setShowAllocateModal] = useState<boolean>(false);
  const [selectedStudentId, setSelectedStudentId] = useState<string>(currentUser?.id || '');
  const [selectedBedNumber, setSelectedBedNumber] = useState<string>('Bed 1');
  const [specialAssistanceNotes, setSpecialAssistanceNotes] = useState<string>('');

  const [showSwapModal, setShowSwapModal] = useState<boolean>(false);
  const [swapTargetRoom, setSwapTargetRoom] = useState<string>('');
  const [swapReason, setSwapReason] = useState<string>('');

  const [notificationMsg, setNotificationMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Filtered rooms
  const filteredRooms = rooms.filter((r) => {
    if (selectedBlock !== 'all' && r.blockId !== selectedBlock) return false;
    if (selectedFloor !== 'all' && r.floor.toString() !== selectedFloor) return false;
    if (selectedStatus !== 'all' && r.status !== selectedStatus) return false;
    if (accessibleOnly && !r.isAccessible) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchNumber = r.roomNumber.toLowerCase().includes(q);
      const matchBlock = r.blockName.toLowerCase().includes(q);
      const matchAmenity = r.amenities.some(a => a.toLowerCase().includes(q));
      if (!matchNumber && !matchBlock && !matchAmenity) return false;
    }
    return true;
  });

  const studentsList = users.filter(u => u.role === 'student');

  const handleAllocateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom) return;

    const studentObj = users.find(u => u.id === selectedStudentId) || currentUser;
    if (!studentObj) return;

    const newAllocation: RoomAllocation = {
      id: `alloc_${Date.now()}`,
      studentId: studentObj.id,
      studentName: studentObj.name,
      studentRollNo: studentObj.rollNo || 'UNASSIGNED',
      studentEmail: studentObj.email,
      blockId: selectedRoom.blockId,
      blockName: selectedRoom.blockName,
      roomId: selectedRoom.id,
      roomNumber: selectedRoom.roomNumber,
      bedNumber: selectedBedNumber,
      allocatedDate: new Date().toISOString().split('T')[0],
      validUntil: '2026-12-31',
      status: isStaff ? 'active' : 'pending_approval',
      allocatedBy: currentUser?.name || 'Self Application',
      specialAssistanceNotes: specialAssistanceNotes || undefined
    };

    try {
      await allocateRoom(newAllocation);
      if (studentObj.approvalStatus === 'pending_warden') {
        await updateStudentApprovalStatus(studentObj.id, 'approved');
      }
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      setNotificationMsg({
        text: isStaff
          ? `Room ${selectedRoom.roomNumber} (${selectedBedNumber}) allocated to ${studentObj.name} successfully!`
          : `Room allocation request for ${selectedRoom.roomNumber} submitted to Warden queue.`,
        type: 'success'
      });
      setShowAllocateModal(false);
      setSelectedRoom(null);
    } catch (err: any) {
      setNotificationMsg({ text: err.message || 'Failed to allocate room.', type: 'error' });
    }
  };

  const handleApproveAllocation = async (allocId: string) => {
    try {
      await updateAllocationStatus(allocId, 'active');
      confetti({ particleCount: 50, spread: 60 });
      setNotificationMsg({ text: 'Allocation approved and synchronized in Firestore.', type: 'success' });
    } catch (err: any) {
      setNotificationMsg({ text: err.message || 'Approval failed.', type: 'error' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Stats Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded bg-emerald-500/20 text-emerald-400">
                <BedDouble className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                Campus Housing Directory
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Hostel Wings & Room Allocation Matrix
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Real-time occupancy grid, universal accessibility filters, solar-equipped wings, and swap management.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {currentUser?.roomNumber && (
              <div className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-left">
                <span className="text-[10px] text-slate-400 uppercase block">Your Assigned Room</span>
                <span className="text-sm font-bold text-emerald-400 font-mono">
                  {currentUser.roomNumber} ({currentUser.bedNumber || 'Bed 1'})
                </span>
              </div>
            )}
            <button
              onClick={() => setShowSwapModal(true)}
              className="py-2 px-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ArrowRightLeft className="w-4 h-4 text-sky-400" />
              Request Room Swap
            </button>
          </div>
        </div>
      </div>

      {notificationMsg && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between gap-3 text-sm ${
            notificationMsg.type === 'success'
              ? 'bg-emerald-950/60 border-emerald-800 text-emerald-300'
              : 'bg-rose-950/60 border-rose-800 text-rose-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {notificationMsg.type === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
            <span>{notificationMsg.text}</span>
          </div>
          <button onClick={() => setNotificationMsg(null)} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* WARDEN / ADMIN ONLY: PENDING STUDENT REGISTRATIONS APPROVAL QUEUE */}
      {isStaff && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Student Registration Approval Queue</h3>
                <p className="text-xs text-slate-400">
                  New student accounts awaiting Warden room allotment and institutional credential verification.
                </p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
              {users.filter(u => u.role === 'student' && u.approvalStatus === 'pending_warden').length} Pending
            </span>
          </div>

          {users.filter(u => u.role === 'student' && u.approvalStatus === 'pending_warden').length === 0 ? (
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>All student registrations are approved and up to date.</span>
            </div>
          ) : (
            <div className="space-y-3">
              {users
                .filter(u => u.role === 'student' && u.approvalStatus === 'pending_warden')
                .map((pendingStudent) => (
                  <div
                    key={pendingStudent.id}
                    className="p-4 bg-slate-950 border border-slate-800/90 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{pendingStudent.name}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30">
                          {pendingStudent.rollNo || 'Pending ID'}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Awaiting Warden
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 flex flex-wrap gap-x-4 gap-y-1">
                        <span>Email: <strong className="text-slate-300">{pendingStudent.email}</strong></span>
                        <span>Dept: <strong className="text-slate-300">{pendingStudent.department || 'Not specified'}</strong></span>
                        {pendingStudent.phone && <span>Phone: <strong className="text-slate-300">{pendingStudent.phone}</strong></span>}
                      </div>
                      {pendingStudent.accessibilityNeeds && pendingStudent.accessibilityNeeds.length > 0 && (
                        <div className="text-xs text-sky-300 flex items-center gap-1.5 pt-1">
                          <Accessibility className="w-3.5 h-3.5" />
                          <span>Special Needs: {pendingStudent.accessibilityNeeds.join(', ')}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          // Find an available room
                          const vacantRoom = rooms.find(r => r.occupiedCount < r.capacity && (pendingStudent.accessibilityNeeds?.length ? r.isAccessible : true)) || rooms.find(r => r.occupiedCount < r.capacity) || rooms[0];
                          if (vacantRoom) {
                            setSelectedStudentId(pendingStudent.id);
                            setSelectedRoom(vacantRoom);
                            setShowAllocateModal(true);
                          }
                        }}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <BedDouble className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Allot Room</span>
                      </button>

                      <button
                        onClick={async () => {
                          try {
                            await updateStudentApprovalStatus(pendingStudent.id, 'approved');
                            confetti({ particleCount: 50, spread: 60 });
                            setNotificationMsg({
                              text: `Student ${pendingStudent.name} approved! They can now log in and access hostel amenities.`,
                              type: 'success'
                            });
                          } catch (err: any) {
                            setNotificationMsg({ text: err.message || 'Failed to approve student.', type: 'error' });
                          }
                        }}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Approve & Verify</span>
                      </button>

                      <button
                        onClick={async () => {
                          const reason = prompt('Please specify rejection reason for this applicant:', 'Incomplete enrollment record');
                          if (reason === null) return;
                          try {
                            await updateStudentApprovalStatus(pendingStudent.id, 'rejected', reason);
                            setNotificationMsg({
                              text: `Student registration for ${pendingStudent.name} rejected.`,
                              type: 'error'
                            });
                          } catch (err: any) {
                            setNotificationMsg({ text: err.message || 'Failed to reject student.', type: 'error' });
                          }
                        }}
                        className="px-3 py-1.5 bg-rose-950/60 hover:bg-rose-900/80 border border-rose-800 text-rose-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <UserX className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {/* Hostel Wings Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {blocks.map((b) => (
          <div
            key={b.id}
            onClick={() => setSelectedBlock(selectedBlock === b.id ? 'all' : b.id)}
            className={`p-4 rounded-xl border transition-all cursor-pointer ${
              selectedBlock === b.id
                ? 'bg-emerald-950/40 border-emerald-500 shadow-sm ring-1 ring-emerald-500'
                : 'bg-slate-900 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-emerald-400">
                  {b.code}
                </span>
                <h3 className="text-sm font-bold text-white mt-2">{b.name}</h3>
              </div>
              <div className="flex items-center gap-1 text-amber-400 text-xs">
                <Sun className="w-3.5 h-3.5" />
                <span>{b.solarCapacityKw} kW</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
              {b.description}
            </p>

            <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span>{b.totalRooms} Rooms • {b.totalBeds} Beds</span>
              {b.isAccessibleWing && (
                <span className="text-sky-400 flex items-center gap-1 font-semibold">
                  <Accessibility className="w-3 h-3" />
                  Accessible
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search room (e.g. A-102, Solar, Bath)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500"
          />
        </div>

        {/* Filter controls */}
        <div className="flex items-center gap-2.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <select
            value={selectedBlock}
            onChange={(e) => setSelectedBlock(e.target.value)}
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-hidden focus:border-emerald-500 shrink-0"
          >
            <option value="all">All Wings (A, B, C, D)</option>
            {blocks.map(b => (
              <option key={b.id} value={b.id}>{b.code} - {b.name.split(' - ')[1] || b.name}</option>
            ))}
          </select>

          <select
            value={selectedFloor}
            onChange={(e) => setSelectedFloor(e.target.value)}
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-hidden focus:border-emerald-500 shrink-0"
          >
            <option value="all">All Floors</option>
            <option value="0">Ground Floor (Level 0)</option>
            <option value="1">1st Floor</option>
            <option value="2">2nd Floor</option>
            <option value="3">3rd Floor</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white focus:outline-hidden focus:border-emerald-500 shrink-0"
          >
            <option value="all">All Statuses</option>
            <option value="available">Vacant / Available</option>
            <option value="partially_occupied">Partially Occupied</option>
            <option value="full">Full Occupancy</option>
            <option value="reserved_accessible">Accessible Suite</option>
            <option value="maintenance">Under Maintenance</option>
          </select>

          <button
            onClick={() => setAccessibleOnly(!accessibleOnly)}
            className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors ${
              accessibleOnly
                ? 'bg-sky-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            <Accessibility className="w-3.5 h-3.5" />
            Universal Accessible
          </button>
        </div>
      </div>

      {/* Room Matrix Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredRooms.map((room) => {
          const availableBeds = room.capacity - room.occupiedCount;
          const isFull = room.status === 'full' || availableBeds === 0;

          return (
            <div
              key={room.id}
              onClick={() => setSelectedRoom(room)}
              className={`p-4 rounded-xl border transition-all cursor-pointer relative group flex flex-col justify-between ${
                room.status === 'available'
                  ? 'bg-slate-900 border-emerald-500/40 hover:border-emerald-400 hover:bg-slate-850'
                  : room.status === 'partially_occupied'
                  ? 'bg-slate-900 border-sky-500/40 hover:border-sky-400 hover:bg-slate-850'
                  : room.status === 'reserved_accessible'
                  ? 'bg-slate-900 border-indigo-500/50 hover:border-indigo-400 hover:bg-slate-850'
                  : room.status === 'maintenance'
                  ? 'bg-slate-900 border-amber-500/40 hover:border-amber-400 opacity-80'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-white font-mono tracking-tight">
                      {room.roomNumber}
                    </span>
                    {room.isAccessible && (
                      <span className="p-1 rounded bg-sky-500/20 text-sky-400" title="Universal Wheelchair Accessible">
                        <Accessibility className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      room.status === 'available'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : room.status === 'partially_occupied'
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                        : room.status === 'reserved_accessible'
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        : room.status === 'maintenance'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {room.status.replace('_', ' ')}
                  </span>
                </div>

                <p className="text-xs text-slate-400">{room.blockName} • Floor {room.floor}</p>

                {/* Bed Slots Visual Indicator */}
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {room.beds.map((bed, bIdx) => (
                    <div
                      key={bed.id || bIdx}
                      className={`p-1.5 rounded text-center text-[10px] font-mono font-medium ${
                        bed.isOccupied
                          ? 'bg-slate-800 text-slate-400 border border-slate-700'
                          : 'bg-emerald-950/60 text-emerald-300 border border-emerald-600/50'
                      }`}
                      title={bed.isOccupied ? `Occupied by: ${bed.occupantName || 'Resident'}` : 'Vacant Bed'}
                    >
                      {bed.bedNumber}
                    </div>
                  ))}
                </div>

                {/* Amenities pills */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {room.amenities.slice(0, 2).map((a, idx) => (
                    <span key={idx} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {a}
                    </span>
                  ))}
                  {room.amenities.length > 2 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                      +{room.amenities.length - 2}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  Rent: <strong className="text-white">${room.monthlyRent}/mo</strong>
                </span>
                <span className="text-emerald-400 group-hover:underline font-semibold flex items-center gap-1">
                  Details &rarr;
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Room Detail & Allocation Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setSelectedRoom(null)} />
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <BedDouble className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Room {selectedRoom.roomNumber}</h3>
                  <p className="text-xs text-slate-400">{selectedRoom.blockName} • Floor {selectedRoom.floor}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedRoom(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div>
                  <span className="text-slate-400 block">Room Type:</span>
                  <span className="font-semibold text-slate-200 uppercase">{selectedRoom.type}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Accessibility:</span>
                  <span className="font-semibold text-sky-400">
                    {selectedRoom.isAccessible ? 'Universal Wheelchair Compliant' : 'Standard'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Capacity & Available:</span>
                  <span className="font-semibold text-emerald-400">
                    {selectedRoom.capacity - selectedRoom.occupiedCount} of {selectedRoom.capacity} Beds Free
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Monthly Rate:</span>
                  <span className="font-semibold text-white">${selectedRoom.monthlyRent} / month</span>
                </div>
              </div>

              {/* Beds & Occupants */}
              <div>
                <h4 className="font-semibold text-slate-300 mb-2">Bed Allocation Status:</h4>
                <div className="space-y-2">
                  {selectedRoom.beds.map((b) => (
                    <div
                      key={b.id}
                      className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-emerald-400">{b.bedNumber}:</span>
                        <span className={b.isOccupied ? 'text-slate-300' : 'text-emerald-400 italic'}>
                          {b.isOccupied ? `${b.occupantName || 'Resident'} (${b.occupantRollNo || 'ID Verified'})` : 'Vacant & Available'}
                        </span>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded ${b.isOccupied ? 'bg-slate-800 text-slate-400' : 'bg-emerald-950 text-emerald-400'}`}>
                        {b.isOccupied ? 'Occupied' : 'Open'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h4 className="font-semibold text-slate-300 mb-1.5">Amenities & Eco Features:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedRoom.amenities.map((amenity, i) => (
                    <span key={i} className="px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      ✓ {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedRoom(null)}
                className="py-2 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold"
              >
                Close
              </button>
              {selectedRoom.status !== 'full' && selectedRoom.status !== 'maintenance' && (
                <button
                  onClick={() => {
                    setShowAllocateModal(true);
                  }}
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  {isStaff ? 'Allocate to Resident' : 'Apply for this Room'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Allocation Form Modal */}
      {showAllocateModal && selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowAllocateModal(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10">
            <h3 className="text-base font-bold text-white mb-1">
              Confirm Allocation: Room {selectedRoom.roomNumber}
            </h3>
            <p className="text-xs text-slate-400 mb-4">{selectedRoom.blockName}</p>

            <form onSubmit={handleAllocateSubmit} className="space-y-4 text-xs">
              {isStaff ? (
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Select Student</label>
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                  >
                    {studentsList.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.rollNo || s.email})</option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-slate-400 block">Applicant:</span>
                  <span className="font-semibold text-slate-200">{currentUser?.name} ({currentUser?.rollNo})</span>
                </div>
              )}

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Bed Selection</label>
                <select
                  value={selectedBedNumber}
                  onChange={(e) => setSelectedBedNumber(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                >
                  {selectedRoom.beds.filter(b => !b.isOccupied).map(b => (
                    <option key={b.id} value={b.bedNumber}>{b.bedNumber} (Vacant)</option>
                  ))}
                  {selectedRoom.beds.filter(b => !b.isOccupied).length === 0 && (
                    <option value="Bed 1">Bed 1</option>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Special Assistance / Accommodation Notes</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Requires ground floor ramp access or ergonomic study desk..."
                  value={specialAssistanceNotes}
                  onChange={(e) => setSpecialAssistanceNotes(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAllocateModal(false)}
                  className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg"
                >
                  {isStaff ? 'Confirm Allotment' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Room Swap Modal */}
      {showSwapModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs" onClick={() => setShowSwapModal(false)} />
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 z-10">
            <h3 className="text-base font-bold text-white mb-1">Request Room Mutual Swap</h3>
            <p className="text-xs text-slate-400 mb-4">Current Room: {currentUser?.roomNumber || 'A-102'}</p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Desired Room Number / Wing</label>
                <input
                  type="text"
                  placeholder="e.g. Block C - 001 (Accessible)"
                  value={swapTargetRoom}
                  onChange={(e) => setSwapTargetRoom(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Reason for Swap Request</label>
                <textarea
                  rows={3}
                  placeholder="Medical/Accessibility need, research proximity, or peer study partner..."
                  value={swapReason}
                  onChange={(e) => setSwapReason(e.target.value)}
                  className="w-full p-2 bg-slate-800 border border-slate-700 rounded-lg text-white"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowSwapModal(false)}
                className="py-2 px-3 bg-slate-800 text-slate-300 rounded-lg text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowSwapModal(false);
                  setNotificationMsg({
                    text: 'Mutual swap application submitted to Warden office for approval.',
                    type: 'success'
                  });
                }}
                className="py-2 px-4 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-lg text-xs"
              >
                Submit Swap Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Allocations Ledger (for Warden/Admin or Audit) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-bold text-white">Active Room Allotment Roster</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">
            {allocations.length} Active Records in Firestore
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                <th className="pb-2">Student Name</th>
                <th className="pb-2">Roll No</th>
                <th className="pb-2">Wing & Room</th>
                <th className="pb-2">Bed</th>
                <th className="pb-2">Allocated Date</th>
                <th className="pb-2">Status</th>
                <th className="pb-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {allocations.map((alloc) => (
                <tr key={alloc.id} className="hover:bg-slate-850/50">
                  <td className="py-2.5 font-semibold text-white">{alloc.studentName}</td>
                  <td className="py-2.5 font-mono text-emerald-400">{alloc.studentRollNo}</td>
                  <td className="py-2.5">{alloc.roomNumber} ({alloc.blockName.split(' - ')[0]})</td>
                  <td className="py-2.5 font-mono">{alloc.bedNumber}</td>
                  <td className="py-2.5 text-slate-400">{alloc.allocatedDate}</td>
                  <td className="py-2.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                      alloc.status === 'active'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {alloc.status}
                    </span>
                  </td>
                  <td className="py-2.5 text-right">
                    {alloc.status === 'pending_approval' && isStaff && (
                      <button
                        onClick={() => handleApproveAllocation(alloc.id)}
                        className="py-1 px-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-semibold"
                      >
                        Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
