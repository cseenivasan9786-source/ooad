export type UserRole = 'student' | 'warden' | 'admin' | 'security' | 'maintenance' | 'mess';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  createdAt: string;
  department?: string;
  rollNo?: string;
  blockId?: string;
  roomNumber?: string;
  bedNumber?: string;
  emergencyContact?: {
    name: string;
    relation: string;
    phone: string;
  };
  accessibilityNeeds?: string[];
  isVerified?: boolean;
  approvalStatus?: 'approved' | 'pending_warden' | 'rejected';
  rejectionReason?: string;
}

export interface HostelBlock {
  id: string;
  name: string;
  code: string;
  totalFloors: number;
  totalRooms: number;
  totalBeds: number;
  isAccessibleWing: boolean;
  solarCapacityKw: number;
  ecoRating: number; // 1-5 stars
  description: string;
  wardenName: string;
  wardenContact: string;
}

export interface Bed {
  id: string;
  bedNumber: string;
  isOccupied: boolean;
  occupantId?: string;
  occupantName?: string;
  occupantRollNo?: string;
}

export interface Room {
  id: string;
  roomNumber: string;
  blockId: string;
  blockName: string;
  floor: number;
  capacity: number;
  occupiedCount: number;
  type: 'single' | 'double' | 'triple' | 'quad' | 'accessible_suite';
  hasAttachedBath: boolean;
  hasAirConditioning: boolean;
  isAccessible: boolean; // Ground floor, wide doors, ramp proximity, tactile indicators
  status: 'available' | 'partially_occupied' | 'full' | 'maintenance' | 'reserved_accessible';
  monthlyRent: number;
  beds: Bed[];
  amenities: string[];
}

export interface RoomAllocation {
  id: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  studentEmail: string;
  blockId: string;
  blockName: string;
  roomId: string;
  roomNumber: string;
  bedNumber: string;
  allocatedDate: string;
  validUntil: string;
  status: 'active' | 'pending_approval' | 'vacated' | 'swap_requested';
  allocatedBy: string;
  swapRequestId?: string;
  specialAssistanceNotes?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  blockId: string;
  roomNumber: string;
  date: string; // YYYY-MM-DD
  status: 'present' | 'absent' | 'on_leave' | 'late_entry';
  checkInTime?: string;
  markedBy: string;
  remarks?: string;
}

export interface GatePass {
  id: string;
  passNumber: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  roomNumber: string;
  blockName: string;
  type: 'day_out' | 'night_out' | 'weekend_leave' | 'emergency';
  outTime: string;
  expectedInTime: string;
  actualInTime?: string;
  reason: string;
  destination: string;
  guardianConsent: boolean;
  status: 'pending' | 'approved' | 'rejected' | 'checked_out' | 'completed' | 'overdue';
  qrData: string;
  approvedBy?: string;
  securityGuardOut?: string;
  securityGuardIn?: string;
  createdAt: string;
}

export interface VisitorPass {
  id: string;
  visitorName: string;
  visitorPhone: string;
  visitorIdType: string;
  visitorIdNumber: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  studentRoom: string;
  relation: string;
  purpose: string;
  visitDate: string;
  inTime?: string;
  outTime?: string;
  status: 'pre_registered' | 'checked_in' | 'completed' | 'denied';
  photoUrl?: string;
  idCardUrl?: string;
  approvedByWarden: boolean;
  securityOfficer: string;
}

export interface Complaint {
  id: string;
  ticketNumber: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  blockName: string;
  roomNumber: string;
  category: 'electrical' | 'plumbing' | 'furniture' | 'wifi' | 'cleanliness' | 'accessibility' | 'mess' | 'security' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent_accessibility';
  title: string;
  description: string;
  imageUrl?: string;
  status: 'submitted' | 'assigned' | 'in_progress' | 'resolved' | 'closed';
  assignedTo?: string; // Maintenance staff name
  assignedStaffId?: string;
  staffNotes?: string;
  resolutionImageUrl?: string;
  resolvedAt?: string;
  rating?: number; // 1-5
  feedback?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FeeInvoice {
  id: string;
  invoiceNumber: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  roomNumber: string;
  semester: string;
  dueDate: string;
  items: {
    name: string;
    category: 'room_rent' | 'mess_dues' | 'eco_sustainability_fund' | 'security_deposit' | 'maintenance';
    amount: number;
  }[];
  totalAmount: number;
  discountOrSubsidy: number; // For special assistance / merit / eco-contributor
  finalAmount: number;
  paidAmount: number;
  status: 'paid' | 'unpaid' | 'partial' | 'overdue';
  paymentDate?: string;
  paymentMethod?: string;
  transactionId?: string;
  receiptUrl?: string;
}

export interface MealItem {
  name: string;
  description: string;
  dietary: ('vegetarian' | 'vegan' | 'gluten_free' | 'high_protein' | 'diabetic_friendly')[];
  caloriesApprox: number;
  carbonScore: 'low' | 'medium' | 'high';
}

export interface MessDayMenu {
  id: string;
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  date: string;
  breakfast: {
    time: string;
    items: MealItem[];
  };
  lunch: {
    time: string;
    items: MealItem[];
  };
  snacks: {
    time: string;
    items: MealItem[];
  };
  dinner: {
    time: string;
    items: MealItem[];
  };
  specialNutritionHighlight: string;
  waterSavedFromCompostLitres: number;
}

export interface MessRebate {
  id: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  fromDate: string;
  toDate: string;
  totalDays: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  rebateAmount: number;
  approvedBy?: string;
  createdAt: string;
}

export interface MessFeedback {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'snacks' | 'dinner';
  foodQualityRating: number; // 1-5
  hygieneRating: number; // 1-5
  ecoFootprintRating: number; // 1-5
  comments: string;
  createdAt: string;
}

export interface AccessibilityRequest {
  id: string;
  ticketId: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  studentContact: string;
  requestType: 'ground_floor_allocation' | 'wheelchair_ramp_assist' | 'tactile_braille_guide' | 'assistive_study_buddy' | 'medical_refrigerator_access' | 'sign_language_support' | 'emergency_evacuation_aid';
  description: string;
  urgency: 'routine' | 'important' | 'critical';
  status: 'pending' | 'under_review' | 'approved' | 'fulfilled' | 'declined';
  assignedCoordinator?: string;
  actionPlan?: string;
  medicalProofUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SustainabilityMetric {
  id: string;
  timestamp: string;
  date: string;
  blockId: string;
  blockName: string;
  electricityKwh: number;
  solarGeneratedKwh: number;
  waterConsumptionLitres: number;
  rainwaterHarvestedLitres: number;
  wasteCompostedKg: number;
  wasteRecycledKg: number;
  wasteLandfillKg: number;
  carbonOffsetKg: number;
  greenPointsAwarded: number;
}

export interface WingEcoScore {
  blockId: string;
  blockName: string;
  rank: number;
  totalGreenPoints: number;
  energySavedPercent: number;
  waterConservationLitres: number;
  wasteDiversionRate: number; // Percentage
  badge: string;
}

export interface NotificationItem {
  id: string;
  userId?: string; // specific user or undefined for broadcast
  roleTarget?: UserRole | 'all';
  title: string;
  message: string;
  type: 'urgent' | 'maintenance' | 'mess' | 'gatepass' | 'sustainability' | 'fee' | 'general';
  isRead: boolean;
  createdAt: string;
  actionLink?: string;
}

export interface UMLDiagramDoc {
  id: string;
  type: 'use_case' | 'class' | 'activity' | 'sequence' | 'component' | 'deployment' | 'ooad_patterns';
  title: string;
  description: string;
  actorsOrEntities: string[];
  keyPrinciples: string[];
  diagramCodeText: string;
}
