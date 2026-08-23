import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  writeBatch
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  uploadString
} from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import {
  UserProfile,
  HostelBlock,
  Room,
  RoomAllocation,
  AttendanceRecord,
  GatePass,
  VisitorPass,
  Complaint,
  FeeInvoice,
  MessDayMenu,
  MessRebate,
  MessFeedback,
  AccessibilityRequest,
  SustainabilityMetric,
  WingEcoScore,
  NotificationItem,
  UMLDiagramDoc
} from '../types';
import {
  SEED_USERS,
  SEED_BLOCKS,
  SEED_ROOMS,
  SEED_ALLOCATIONS,
  SEED_ATTENDANCE,
  SEED_GATE_PASSES,
  SEED_VISITORS,
  SEED_COMPLAINTS,
  SEED_FEES,
  SEED_MESS_MENUS,
  SEED_REBATES,
  SEED_FEEDBACKS,
  SEED_ACCESSIBILITY_REQUESTS,
  SEED_SUSTAINABILITY,
  SEED_ECO_SCORES,
  SEED_NOTIFICATIONS,
  SEED_UML_DOCS
} from '../data/seedData';

// Collection Names
export const COLLECTIONS = {
  USERS: 'users',
  BLOCKS: 'hostel_blocks',
  ROOMS: 'rooms',
  ALLOCATIONS: 'room_allocations',
  ATTENDANCE: 'attendance_records',
  GATE_PASSES: 'gate_passes',
  VISITORS: 'visitor_passes',
  COMPLAINTS: 'complaints',
  FEES: 'fee_invoices',
  MESS_MENUS: 'mess_menus',
  MESS_REBATES: 'mess_rebates',
  MESS_FEEDBACKS: 'mess_feedbacks',
  ACCESSIBILITY: 'accessibility_requests',
  SUSTAINABILITY: 'sustainability_metrics',
  ECO_SCORES: 'wing_eco_scores',
  NOTIFICATIONS: 'notifications',
  UML_DOCS: 'uml_docs'
};

// Check and seed initial data in Firestore if empty
let isInitialized = false;

export async function initializeDatabaseSeed(): Promise<void> {
  if (isInitialized) return;
  try {
    const blocksSnap = await getDocs(collection(db, COLLECTIONS.BLOCKS));
    if (blocksSnap.empty) {
      console.log('Seeding initial hostel data to Firestore...');
      const batch = writeBatch(db);

      // Seed Users
      SEED_USERS.forEach(u => {
        batch.set(doc(db, COLLECTIONS.USERS, u.id), u);
      });

      // Seed Blocks
      SEED_BLOCKS.forEach(b => {
        batch.set(doc(db, COLLECTIONS.BLOCKS, b.id), b);
      });

      // Seed Rooms
      SEED_ROOMS.forEach(r => {
        batch.set(doc(db, COLLECTIONS.ROOMS, r.id), r);
      });

      // Seed Allocations
      SEED_ALLOCATIONS.forEach(a => {
        batch.set(doc(db, COLLECTIONS.ALLOCATIONS, a.id), a);
      });

      // Seed Gate Passes
      SEED_GATE_PASSES.forEach(g => {
        batch.set(doc(db, COLLECTIONS.GATE_PASSES, g.id), g);
      });

      // Seed Complaints
      SEED_COMPLAINTS.forEach(c => {
        batch.set(doc(db, COLLECTIONS.COMPLAINTS, c.id), c);
      });

      // Seed Attendance
      SEED_ATTENDANCE.forEach(att => {
        batch.set(doc(db, COLLECTIONS.ATTENDANCE, att.id), att);
      });

      // Seed Visitors
      SEED_VISITORS.forEach(v => {
        batch.set(doc(db, COLLECTIONS.VISITORS, v.id), v);
      });

      // Seed Fees
      SEED_FEES.forEach(f => {
        batch.set(doc(db, COLLECTIONS.FEES, f.id), f);
      });

      // Seed Mess Menus
      SEED_MESS_MENUS.forEach(m => {
        batch.set(doc(db, COLLECTIONS.MESS_MENUS, m.id), m);
      });

      // Seed Rebates
      SEED_REBATES.forEach(reb => {
        batch.set(doc(db, COLLECTIONS.MESS_REBATES, reb.id), reb);
      });

      // Seed Feedbacks
      SEED_FEEDBACKS.forEach(fb => {
        batch.set(doc(db, COLLECTIONS.MESS_FEEDBACKS, fb.id), fb);
      });

      // Seed Accessibility
      SEED_ACCESSIBILITY_REQUESTS.forEach(acc => {
        batch.set(doc(db, COLLECTIONS.ACCESSIBILITY, acc.id), acc);
      });

      // Seed Sustainability
      SEED_SUSTAINABILITY.forEach(s => {
        batch.set(doc(db, COLLECTIONS.SUSTAINABILITY, s.id), s);
      });

      // Seed Eco Scores
      SEED_ECO_SCORES.forEach(es => {
        batch.set(doc(db, COLLECTIONS.ECO_SCORES, es.blockId), es);
      });

      // Seed Notifications
      SEED_NOTIFICATIONS.forEach(n => {
        batch.set(doc(db, COLLECTIONS.NOTIFICATIONS, n.id), n);
      });

      // Seed UML Docs
      SEED_UML_DOCS.forEach(uml => {
        batch.set(doc(db, COLLECTIONS.UML_DOCS, uml.id), uml);
      });

      await batch.commit();
      console.log('Seed completed successfully to Firestore.');
    }
    isInitialized = true;
  } catch (err) {
    console.warn('Firestore seeding initialized with local fallback:', err);
    isInitialized = true;
  }
}

// ----------------- GENERIC REAL-TIME SUBSCRIPTION HOOK HELPER -----------------
export function subscribeCollection<T>(
  collectionName: string,
  fallbackData: T[],
  onUpdate: (data: T[]) => void
) {
  try {
    const colRef = collection(db, collectionName);
    const unsubscribe = onSnapshot(
      colRef,
      (snapshot) => {
        if (snapshot.empty) {
          onUpdate(fallbackData);
        } else {
          const items: T[] = [];
          snapshot.forEach((d) => {
            items.push({ ...d.data(), id: d.id } as unknown as T);
          });
          onUpdate(items);
        }
      },
      (error) => {
        console.warn(`Error subscribing to ${collectionName}:`, error);
        onUpdate(fallbackData);
      }
    );
    return unsubscribe;
  } catch (err) {
    console.warn(`Firestore subscribe catch on ${collectionName}:`, err);
    onUpdate(fallbackData);
    return () => {};
  }
}

// ----------------- ROOMS & ALLOCATIONS -----------------
export async function createOrUpdateRoom(room: Room): Promise<void> {
  const roomRef = doc(db, COLLECTIONS.ROOMS, room.id);
  await setDoc(roomRef, room, { merge: true });
}

export async function allocateRoom(allocation: RoomAllocation): Promise<void> {
  const allocRef = doc(db, COLLECTIONS.ALLOCATIONS, allocation.id);
  await setDoc(allocRef, allocation);

  // Update room occupancy & student record
  const roomRef = doc(db, COLLECTIONS.ROOMS, allocation.roomId);
  // Also update user profile with room info
  const userRef = doc(db, COLLECTIONS.USERS, allocation.studentId);
  try {
    await updateDoc(userRef, {
      blockId: allocation.blockId,
      roomNumber: allocation.roomNumber,
      bedNumber: allocation.bedNumber
    });
  } catch (e) {
    console.warn('User update in allocateRoom fallback:', e);
  }
}

export async function updateAllocationStatus(
  allocationId: string,
  status: RoomAllocation['status']
): Promise<void> {
  const allocRef = doc(db, COLLECTIONS.ALLOCATIONS, allocationId);
  await updateDoc(allocRef, { status });
}

// ----------------- GATE PASSES -----------------
export async function createGatePass(pass: GatePass): Promise<void> {
  const passRef = doc(db, COLLECTIONS.GATE_PASSES, pass.id);
  await setDoc(passRef, pass);
}

export async function updateGatePassStatus(
  passId: string,
  updates: Partial<GatePass>
): Promise<void> {
  const passRef = doc(db, COLLECTIONS.GATE_PASSES, passId);
  await updateDoc(passRef, updates);
}

// ----------------- COMPLAINTS & MAINTENANCE -----------------
export async function createComplaint(complaint: Complaint): Promise<void> {
  const compRef = doc(db, COLLECTIONS.COMPLAINTS, complaint.id);
  await setDoc(compRef, complaint);
}

export async function updateComplaintStatus(
  complaintId: string,
  updates: Partial<Complaint>
): Promise<void> {
  const compRef = doc(db, COLLECTIONS.COMPLAINTS, complaintId);
  await updateDoc(compRef, { ...updates, updatedAt: new Date().toISOString() });
}

// ----------------- ATTENDANCE -----------------
export async function recordAttendance(record: AttendanceRecord): Promise<void> {
  const attRef = doc(db, COLLECTIONS.ATTENDANCE, record.id);
  await setDoc(attRef, record);
}

// ----------------- VISITORS -----------------
export async function createVisitorPass(visitor: VisitorPass): Promise<void> {
  const visRef = doc(db, COLLECTIONS.VISITORS, visitor.id);
  await setDoc(visRef, visitor);
}

export async function updateVisitorStatus(
  visitorId: string,
  updates: Partial<VisitorPass>
): Promise<void> {
  const visRef = doc(db, COLLECTIONS.VISITORS, visitorId);
  await updateDoc(visRef, updates);
}

// ----------------- FEES & INVOICES -----------------
export async function recordFeePayment(
  invoiceId: string,
  paymentData: {
    paidAmount: number;
    paymentMethod: string;
    transactionId: string;
    receiptUrl?: string;
  }
): Promise<void> {
  const feeRef = doc(db, COLLECTIONS.FEES, invoiceId);
  await updateDoc(feeRef, {
    paidAmount: paymentData.paidAmount,
    paymentMethod: paymentData.paymentMethod,
    transactionId: paymentData.transactionId,
    receiptUrl: paymentData.receiptUrl || '',
    paymentDate: new Date().toISOString().split('T')[0],
    status: 'paid'
  });
}

// ----------------- MESS MANAGEMENT -----------------
export async function createMessRebate(rebate: MessRebate): Promise<void> {
  const rebRef = doc(db, COLLECTIONS.MESS_REBATES, rebate.id);
  await setDoc(rebRef, rebate);
}

export async function submitMessFeedback(feedback: MessFeedback): Promise<void> {
  const fbRef = doc(db, COLLECTIONS.MESS_FEEDBACKS, feedback.id);
  await setDoc(fbRef, feedback);
}

export async function updateMessMenu(menu: MessDayMenu): Promise<void> {
  const menuRef = doc(db, COLLECTIONS.MESS_MENUS, menu.id);
  await setDoc(menuRef, menu, { merge: true });
}

// ----------------- ACCESSIBILITY REQUESTS -----------------
export async function createAccessibilityRequest(req: AccessibilityRequest): Promise<void> {
  const accRef = doc(db, COLLECTIONS.ACCESSIBILITY, req.id);
  await setDoc(accRef, req);
}

export async function updateAccessibilityStatus(
  reqId: string,
  updates: Partial<AccessibilityRequest>
): Promise<void> {
  const accRef = doc(db, COLLECTIONS.ACCESSIBILITY, reqId);
  await updateDoc(accRef, { ...updates, updatedAt: new Date().toISOString() });
}

// ----------------- SUSTAINABILITY & ECO-LOGGING -----------------
export async function logSustainabilityTelemetry(metric: SustainabilityMetric): Promise<void> {
  const sustRef = doc(db, COLLECTIONS.SUSTAINABILITY, metric.id);
  await setDoc(sustRef, metric);
}

export async function updateWingEcoScore(score: WingEcoScore): Promise<void> {
  const scoreRef = doc(db, COLLECTIONS.ECO_SCORES, score.blockId);
  await setDoc(scoreRef, score, { merge: true });
}

// ----------------- GENERIC REAL-TIME OBSERVER -----------------
export function subscribeToCollection<T>(
  collectionKey: keyof typeof COLLECTIONS | string,
  callback: (data: T[]) => void
): () => void {
  try {
    const colName = (COLLECTIONS as any)[collectionKey.toUpperCase()] || collectionKey;
    const colRef = collection(db, colName);
    return onSnapshot(colRef, (snapshot) => {
      const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() })) as T[];
      callback(items);
    }, (err) => {
      console.warn(`Firestore subscription warning on ${collectionKey}:`, err);
    });
  } catch (err) {
    console.warn(`Subscription initialization error for ${collectionKey}:`, err);
    return () => {};
  }
}

export const seedInitialDatabase = initializeDatabaseSeed;

export function getLocalRegisteredUsers(): UserProfile[] {
  try {
    const raw = localStorage.getItem('ecohostel_registered_users');
    if (!raw) return [];
    return JSON.parse(raw) as UserProfile[];
  } catch (e) {
    return [];
  }
}

export function saveLocalRegisteredUser(user: UserProfile): void {
  try {
    const existing = getLocalRegisteredUsers();
    const index = existing.findIndex(u => u.id === user.id || u.email.toLowerCase() === user.email.toLowerCase());
    let updated: UserProfile[];
    if (index >= 0) {
      updated = [...existing];
      updated[index] = { ...updated[index], ...user };
    } else {
      updated = [user, ...existing];
    }
    localStorage.setItem('ecohostel_registered_users', JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('ecohostel_users_updated', { detail: user }));
  } catch (e) {
    console.warn('Error saving local registered user:', e);
  }
}

export function subscribeToUsers(callback: (data: UserProfile[]) => void): () => void {
  const computeMergedUsers = (firestoreDocs: UserProfile[] = []): UserProfile[] => {
    const localUsers = getLocalRegisteredUsers();
    const map = new Map<string, UserProfile>();

    // 1. Base seed users
    SEED_USERS.forEach(u => map.set(u.id, { ...u }));

    // 2. Overlay firestore users
    firestoreDocs.forEach(u => {
      if (u.id) {
        map.set(u.id, { ...(map.get(u.id) || {}), ...u });
      }
    });

    // 3. Overlay local registered users
    localUsers.forEach(u => {
      if (u.id) {
        map.set(u.id, { ...(map.get(u.id) || {}), ...u });
      }
    });

    return Array.from(map.values());
  };

  // Initial immediate push
  callback(computeMergedUsers());

  let latestFirestore: UserProfile[] = [];

  // Listen to Firestore
  let unsubscribeFirestore = () => {};
  try {
    const colRef = collection(db, COLLECTIONS.USERS);
    unsubscribeFirestore = onSnapshot(colRef, (snapshot) => {
      latestFirestore = snapshot.docs.map(d => ({ id: d.id, ...d.data() })) as UserProfile[];
      callback(computeMergedUsers(latestFirestore));
    }, (err) => {
      console.warn('Users Firestore subscription notice:', err);
    });
  } catch (e) {
    console.warn('Cannot attach users listener:', e);
  }

  // Listen to custom window updates
  const handleLocalUpdate = () => {
    callback(computeMergedUsers(latestFirestore));
  };

  window.addEventListener('ecohostel_users_updated', handleLocalUpdate);
  window.addEventListener('storage', handleLocalUpdate);

  return () => {
    unsubscribeFirestore();
    window.removeEventListener('ecohostel_users_updated', handleLocalUpdate);
    window.removeEventListener('storage', handleLocalUpdate);
  };
}

export async function sendNotification(notif: NotificationItem): Promise<void> {
  const notifRef = doc(db, COLLECTIONS.NOTIFICATIONS, notif.id);
  await setDoc(notifRef, notif);
}

export async function markNotificationAsRead(notifId: string): Promise<void> {
  const notifRef = doc(db, COLLECTIONS.NOTIFICATIONS, notifId);
  await updateDoc(notifRef, { isRead: true });
}

export async function updateStudentApprovalStatus(
  studentId: string,
  status: 'approved' | 'rejected',
  rejectionReason?: string
): Promise<void> {
  // Update Firestore if available
  try {
    const userRef = doc(db, COLLECTIONS.USERS, studentId);
    await updateDoc(userRef, {
      approvalStatus: status,
      isVerified: status === 'approved',
      rejectionReason: rejectionReason || ''
    });
  } catch (err) {
    console.warn('Firestore updateDoc student status notice:', err);
  }

  // Update in memory SEED_USERS if present
  const seedMatch = SEED_USERS.find(u => u.id === studentId);
  if (seedMatch) {
    seedMatch.approvalStatus = status;
    seedMatch.isVerified = status === 'approved';
    if (rejectionReason) seedMatch.rejectionReason = rejectionReason;
  }

  // Update local storage
  const localList = getLocalRegisteredUsers();
  const localIdx = localList.findIndex(u => u.id === studentId);
  if (localIdx >= 0) {
    localList[localIdx].approvalStatus = status;
    localList[localIdx].isVerified = status === 'approved';
    if (rejectionReason) localList[localIdx].rejectionReason = rejectionReason;
    localStorage.setItem('ecohostel_registered_users', JSON.stringify(localList));
  } else if (seedMatch) {
    localList.unshift({ ...seedMatch });
    localStorage.setItem('ecohostel_registered_users', JSON.stringify(localList));
  }

  window.dispatchEvent(new CustomEvent('ecohostel_users_updated'));
}

// ----------------- CLOUD STORAGE UPLOADER -----------------
export async function uploadFileToCloudStorage(
  file: File | Blob,
  path: string
): Promise<string> {
  try {
    const storageReference = ref(storage, path);
    const snapshot = await uploadBytes(storageReference, file);
    const downloadUrl = await getDownloadURL(snapshot.ref);
    return downloadUrl;
  } catch (error) {
    console.warn('Direct Firebase Storage upload failed or restricted, converting to secure data URL fallback:', error);
    // Secure Base64/DataURL fallback for preview & persistence in Firestore
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
}
