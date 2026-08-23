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

export const SEED_USERS: UserProfile[] = [
  {
    id: 'usr_student_1',
    email: 'alex.chen@campus.edu',
    name: 'Alex Chen',
    role: 'student',
    phone: '+1 (555) 234-5678',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-15T08:00:00Z',
    department: 'Computer Science & Engineering',
    rollNo: 'CSE2024-042',
    blockId: 'blk_a',
    roomNumber: 'A-102',
    bedNumber: 'Bed 1',
    emergencyContact: {
      name: 'Elena Chen',
      relation: 'Mother',
      phone: '+1 (555) 987-6543'
    },
    accessibilityNeeds: ['Wheelchair accessible desk'],
    isVerified: true
  },
  {
    id: 'usr_student_2',
    email: 'samira.patel@campus.edu',
    name: 'Samira Patel',
    role: 'student',
    phone: '+1 (555) 345-6789',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-16T08:00:00Z',
    department: 'Environmental Science',
    rollNo: 'ENV2024-018',
    blockId: 'blk_a',
    roomNumber: 'A-104',
    bedNumber: 'Bed 2',
    emergencyContact: {
      name: 'Rajesh Patel',
      relation: 'Father',
      phone: '+1 (555) 876-5432'
    },
    accessibilityNeeds: [],
    isVerified: true
  },
  {
    id: 'usr_student_3',
    email: 'marcus.vance@campus.edu',
    name: 'Marcus Vance',
    role: 'student',
    phone: '+1 (555) 456-7890',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-17T08:00:00Z',
    department: 'Mechanical Engineering',
    rollNo: 'MEC2023-089',
    blockId: 'blk_c',
    roomNumber: 'C-001',
    bedNumber: 'Bed 1',
    emergencyContact: {
      name: 'Laura Vance',
      relation: 'Guardian',
      phone: '+1 (555) 765-4321'
    },
    accessibilityNeeds: ['Ground floor required', 'Tactile doorway indicator'],
    isVerified: true
  },
  {
    id: 'usr_student_pending_1',
    email: 'kavya.sharma@campus.edu',
    name: 'Kavya Sharma',
    role: 'student',
    phone: '+1 (555) 512-3490',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-08-20T10:30:00Z',
    department: 'Electronics & Communication',
    rollNo: 'ECE2026-033',
    accessibilityNeeds: ['Braille elevator assistance'],
    approvalStatus: 'pending_warden',
    isVerified: false
  },
  {
    id: 'usr_student_pending_2',
    email: 'lucas.mendez@campus.edu',
    name: 'Lucas Mendez',
    role: 'student',
    phone: '+1 (555) 623-8821',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-08-22T14:15:00Z',
    department: 'Biotechnology & Bioengineering',
    rollNo: 'BIO2026-015',
    accessibilityNeeds: ['Ground floor ramp access'],
    approvalStatus: 'pending_warden',
    isVerified: false
  },
  {
    id: 'usr_warden_1',
    email: 'dr.robert.stone@campus.edu',
    name: 'Dr. Robert Stone',
    role: 'warden',
    phone: '+1 (555) 567-8901',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-08-01T08:00:00Z',
    department: 'Hostel Affairs & Student Welfare',
    isVerified: true
  },
  {
    id: 'usr_admin_1',
    email: 'admin.hostel@campus.edu',
    name: 'Prof. Sarah Jenkins',
    role: 'admin',
    phone: '+1 (555) 678-9012',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-06-01T08:00:00Z',
    department: 'Campus Infrastructure & Sustainability',
    isVerified: true
  },
  {
    id: 'usr_security_1',
    email: 'chief.ramirez@campus.edu',
    name: 'Officer David Ramirez',
    role: 'security',
    phone: '+1 (555) 789-0123',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-09-10T08:00:00Z',
    department: 'Campus Safety & Gate Control',
    isVerified: true
  },
  {
    id: 'usr_maint_1',
    email: 'tom.bradley@campus.edu',
    name: 'Tom Bradley',
    role: 'maintenance',
    phone: '+1 (555) 890-1234',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-10-05T08:00:00Z',
    department: 'Facilities, Solar & Electricals',
    isVerified: true
  },
  {
    id: 'usr_mess_1',
    email: 'chef.aravind@campus.edu',
    name: 'Chef Aravind Menon',
    role: 'mess',
    phone: '+1 (555) 901-2345',
    avatarUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-11-12T08:00:00Z',
    department: 'Culinary & Zero-Waste Mess Management',
    isVerified: true
  }
];

export const SEED_BLOCKS: HostelBlock[] = [
  {
    id: 'blk_a',
    name: 'Block A - Green Oasis (Eco-Wing)',
    code: 'BLK-A',
    totalFloors: 4,
    totalRooms: 40,
    totalBeds: 100,
    isAccessibleWing: true,
    solarCapacityKw: 45,
    ecoRating: 5,
    description: 'Rooftop solar powered wing with greywater filtration and intelligent HVAC monitors.',
    wardenName: 'Dr. Robert Stone',
    wardenContact: '+1 (555) 567-8901'
  },
  {
    id: 'blk_b',
    name: 'Block B - Harmony (Silent Study Wing)',
    code: 'BLK-B',
    totalFloors: 4,
    totalRooms: 48,
    totalBeds: 120,
    isAccessibleWing: false,
    solarCapacityKw: 30,
    ecoRating: 4,
    description: 'Acoustically insulated rooms with dedicated 24/7 collaborative green pods.',
    wardenName: 'Dr. Maya Lin',
    wardenContact: '+1 (555) 567-8902'
  },
  {
    id: 'blk_c',
    name: 'Block C - Horizon (Universal Accessible Wing)',
    code: 'BLK-C',
    totalFloors: 3,
    totalRooms: 30,
    totalBeds: 60,
    isAccessibleWing: true,
    solarCapacityKw: 25,
    ecoRating: 5,
    description: 'Fully zero-barrier architecture with wide elevator access, tactile ramps, and emergency pull cords.',
    wardenName: 'Prof. Sarah Jenkins',
    wardenContact: '+1 (555) 678-9012'
  },
  {
    id: 'blk_d',
    name: 'Block D - Pioneer (Postgraduate Wing)',
    code: 'BLK-D',
    totalFloors: 3,
    totalRooms: 36,
    totalBeds: 72,
    isAccessibleWing: true,
    solarCapacityKw: 20,
    ecoRating: 4,
    description: 'Independent studio and double occupancy rooms for research scholars and seniors.',
    wardenName: 'Dr. Robert Stone',
    wardenContact: '+1 (555) 567-8901'
  }
];

export const SEED_ROOMS: Room[] = [
  // Block A Rooms
  {
    id: 'rm_a_101',
    roomNumber: 'A-101',
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    floor: 1,
    capacity: 2,
    occupiedCount: 2,
    type: 'double',
    hasAttachedBath: true,
    hasAirConditioning: true,
    isAccessible: true,
    status: 'full',
    monthlyRent: 450,
    beds: [
      { id: 'b_a101_1', bedNumber: 'Bed 1', isOccupied: true, occupantId: 'usr_st_demo1', occupantName: 'Kavita Rao', occupantRollNo: 'CSE2024-009' },
      { id: 'b_a101_2', bedNumber: 'Bed 2', isOccupied: true, occupantId: 'usr_st_demo2', occupantName: 'Liam O\'Connor', occupantRollNo: 'ECE2024-012' }
    ],
    amenities: ['Solar Hot Water', 'High Speed Wi-Fi', 'Balcony Garden', 'Smart Power Meter']
  },
  {
    id: 'rm_a_102',
    roomNumber: 'A-102',
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    floor: 1,
    capacity: 2,
    occupiedCount: 1,
    type: 'double',
    hasAttachedBath: true,
    hasAirConditioning: true,
    isAccessible: true,
    status: 'partially_occupied',
    monthlyRent: 450,
    beds: [
      { id: 'b_a102_1', bedNumber: 'Bed 1', isOccupied: true, occupantId: 'usr_student_1', occupantName: 'Alex Chen', occupantRollNo: 'CSE2024-042' },
      { id: 'b_a102_2', bedNumber: 'Bed 2', isOccupied: false }
    ],
    amenities: ['Accessible Ramp', 'Ergonomic Desk', 'Smart Submeter', 'Solar Hot Water']
  },
  {
    id: 'rm_a_103',
    roomNumber: 'A-103',
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    floor: 1,
    capacity: 2,
    occupiedCount: 0,
    type: 'double',
    hasAttachedBath: true,
    hasAirConditioning: true,
    isAccessible: true,
    status: 'available',
    monthlyRent: 450,
    beds: [
      { id: 'b_a103_1', bedNumber: 'Bed 1', isOccupied: false },
      { id: 'b_a103_2', bedNumber: 'Bed 2', isOccupied: false }
    ],
    amenities: ['Wide Doorframe', 'Emergency Call Button', 'Solar Hot Water']
  },
  {
    id: 'rm_a_104',
    roomNumber: 'A-104',
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    floor: 1,
    capacity: 2,
    occupiedCount: 1,
    type: 'double',
    hasAttachedBath: true,
    hasAirConditioning: false,
    isAccessible: false,
    status: 'partially_occupied',
    monthlyRent: 380,
    beds: [
      { id: 'b_a104_1', bedNumber: 'Bed 1', isOccupied: false },
      { id: 'b_a104_2', bedNumber: 'Bed 2', isOccupied: true, occupantId: 'usr_student_2', occupantName: 'Samira Patel', occupantRollNo: 'ENV2024-018' }
    ],
    amenities: ['Natural Cross Ventilation', 'Balcony View', 'Study Loft']
  },
  {
    id: 'rm_a_201',
    roomNumber: 'A-201',
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    floor: 2,
    capacity: 3,
    occupiedCount: 3,
    type: 'triple',
    hasAttachedBath: true,
    hasAirConditioning: false,
    isAccessible: false,
    status: 'full',
    monthlyRent: 320,
    beds: [
      { id: 'b_a201_1', bedNumber: 'Bed 1', isOccupied: true, occupantName: 'Rohan Sharma', occupantRollNo: 'CIV2024-011' },
      { id: 'b_a201_2', bedNumber: 'Bed 2', isOccupied: true, occupantName: 'Carlos Diaz', occupantRollNo: 'CIV2024-012' },
      { id: 'b_a201_3', bedNumber: 'Bed 3', isOccupied: true, occupantName: 'Tariq Aziz', occupantRollNo: 'CIV2024-013' }
    ],
    amenities: ['LED Lighting', 'Built-in Bookcases', 'Recycling Hamper']
  },
  {
    id: 'rm_a_202',
    roomNumber: 'A-202',
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    floor: 2,
    capacity: 3,
    occupiedCount: 1,
    type: 'triple',
    hasAttachedBath: true,
    hasAirConditioning: false,
    isAccessible: false,
    status: 'partially_occupied',
    monthlyRent: 320,
    beds: [
      { id: 'b_a202_1', bedNumber: 'Bed 1', isOccupied: true, occupantName: 'Hassan Ali', occupantRollNo: 'MEC2024-055' },
      { id: 'b_a202_2', bedNumber: 'Bed 2', isOccupied: false },
      { id: 'b_a202_3', bedNumber: 'Bed 3', isOccupied: false }
    ],
    amenities: ['Study Tables', 'Dual Wardrobes', 'Energy Meter']
  },
  // Block C Universal Accessible Rooms
  {
    id: 'rm_c_001',
    roomNumber: 'C-001',
    blockId: 'blk_c',
    blockName: 'Block C - Horizon (Accessible)',
    floor: 0,
    capacity: 2,
    occupiedCount: 1,
    type: 'accessible_suite',
    hasAttachedBath: true,
    hasAirConditioning: true,
    isAccessible: true,
    status: 'reserved_accessible',
    monthlyRent: 400,
    beds: [
      { id: 'b_c001_1', bedNumber: 'Bed 1', isOccupied: true, occupantId: 'usr_student_3', occupantName: 'Marcus Vance', occupantRollNo: 'MEC2023-089' },
      { id: 'b_c001_2', bedNumber: 'Bed 2', isOccupied: false }
    ],
    amenities: ['Roll-in Shower', 'Grab Bars', 'Tactile Braille Door', 'Direct Level Ramp Access', 'Emergency Intercom']
  },
  {
    id: 'rm_c_002',
    roomNumber: 'C-002',
    blockId: 'blk_c',
    blockName: 'Block C - Horizon (Accessible)',
    floor: 0,
    capacity: 2,
    occupiedCount: 0,
    type: 'accessible_suite',
    hasAttachedBath: true,
    hasAirConditioning: true,
    isAccessible: true,
    status: 'available',
    monthlyRent: 400,
    beds: [
      { id: 'b_c002_1', bedNumber: 'Bed 1', isOccupied: false },
      { id: 'b_c002_2', bedNumber: 'Bed 2', isOccupied: false }
    ],
    amenities: ['Automated Sliding Door', 'Emergency Medical Strobe', 'Visual Fire Alarm', 'Wheelchair Turning Radius']
  },
  // Block B Quiet Wing
  {
    id: 'rm_b_101',
    roomNumber: 'B-101',
    blockId: 'blk_b',
    blockName: 'Block B - Harmony',
    floor: 1,
    capacity: 1,
    occupiedCount: 1,
    type: 'single',
    hasAttachedBath: true,
    hasAirConditioning: true,
    isAccessible: false,
    status: 'full',
    monthlyRent: 550,
    beds: [
      { id: 'b_b101_1', bedNumber: 'Bed 1', isOccupied: true, occupantName: 'Jessica Wu', occupantRollNo: 'BIO2024-001' }
    ],
    amenities: ['Acoustic Soundproofing', 'Standing Desk', 'Ethernet Jack']
  },
  {
    id: 'rm_b_102',
    roomNumber: 'B-102',
    blockId: 'blk_b',
    blockName: 'Block B - Harmony',
    floor: 1,
    capacity: 1,
    occupiedCount: 0,
    type: 'single',
    hasAttachedBath: true,
    hasAirConditioning: true,
    isAccessible: false,
    status: 'available',
    monthlyRent: 550,
    beds: [
      { id: 'b_b102_1', bedNumber: 'Bed 1', isOccupied: false }
    ],
    amenities: ['Sound Dampening Panels', 'High-speed Fiber', 'Natural Daylight Skylight']
  },
  {
    id: 'rm_b_103',
    roomNumber: 'B-103',
    blockId: 'blk_b',
    blockName: 'Block B - Harmony',
    floor: 1,
    capacity: 2,
    occupiedCount: 0,
    type: 'double',
    hasAttachedBath: false,
    hasAirConditioning: false,
    isAccessible: false,
    status: 'maintenance',
    monthlyRent: 350,
    beds: [
      { id: 'b_b103_1', bedNumber: 'Bed 1', isOccupied: false },
      { id: 'b_b103_2', bedNumber: 'Bed 2', isOccupied: false }
    ],
    amenities: ['Under HVAC Servicing', 'Painting in progress']
  }
];

export const SEED_ALLOCATIONS: RoomAllocation[] = [
  {
    id: 'alloc_01',
    studentId: 'usr_student_1',
    studentName: 'Alex Chen',
    studentRollNo: 'CSE2024-042',
    studentEmail: 'alex.chen@campus.edu',
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    roomId: 'rm_a_102',
    roomNumber: 'A-102',
    bedNumber: 'Bed 1',
    allocatedDate: '2026-01-20',
    validUntil: '2026-12-31',
    status: 'active',
    allocatedBy: 'Dr. Robert Stone',
    specialAssistanceNotes: 'Prioritized ground floor room near ramp entry.'
  },
  {
    id: 'alloc_02',
    studentId: 'usr_student_2',
    studentName: 'Samira Patel',
    studentRollNo: 'ENV2024-018',
    studentEmail: 'samira.patel@campus.edu',
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    roomId: 'rm_a_104',
    roomNumber: 'A-104',
    bedNumber: 'Bed 2',
    allocatedDate: '2026-01-22',
    validUntil: '2026-12-31',
    status: 'active',
    allocatedBy: 'Dr. Robert Stone'
  },
  {
    id: 'alloc_03',
    studentId: 'usr_student_3',
    studentName: 'Marcus Vance',
    studentRollNo: 'MEC2023-089',
    studentEmail: 'marcus.vance@campus.edu',
    blockId: 'blk_c',
    blockName: 'Block C - Horizon (Accessible)',
    roomId: 'rm_c_001',
    roomNumber: 'C-001',
    bedNumber: 'Bed 1',
    allocatedDate: '2026-01-18',
    validUntil: '2026-12-31',
    status: 'active',
    allocatedBy: 'Prof. Sarah Jenkins',
    specialAssistanceNotes: 'Special Universal Design suite with grab bar access.'
  }
];

export const SEED_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att_01',
    studentId: 'usr_student_1',
    studentName: 'Alex Chen',
    studentRollNo: 'CSE2024-042',
    blockId: 'blk_a',
    roomNumber: 'A-102',
    date: '2026-08-23',
    status: 'present',
    checkInTime: '21:30',
    markedBy: 'Officer David Ramirez',
    remarks: 'Verified at biometric gate'
  },
  {
    id: 'att_02',
    studentId: 'usr_student_2',
    studentName: 'Samira Patel',
    studentRollNo: 'ENV2024-018',
    blockId: 'blk_a',
    roomNumber: 'A-104',
    date: '2026-08-23',
    status: 'late_entry',
    checkInTime: '22:45',
    markedBy: 'Officer David Ramirez',
    remarks: 'Library research work (Gate pass verified)'
  },
  {
    id: 'att_03',
    studentId: 'usr_student_3',
    studentName: 'Marcus Vance',
    studentRollNo: 'MEC2023-089',
    blockId: 'blk_c',
    roomNumber: 'C-001',
    date: '2026-08-23',
    status: 'present',
    checkInTime: '20:15',
    markedBy: 'Dr. Robert Stone'
  }
];

export const SEED_GATE_PASSES: GatePass[] = [
  {
    id: 'gp_01',
    passNumber: 'GP-2026-0881',
    studentId: 'usr_student_1',
    studentName: 'Alex Chen',
    studentRollNo: 'CSE2024-042',
    roomNumber: 'A-102',
    blockName: 'Block A',
    type: 'day_out',
    outTime: '2026-08-23T14:00',
    expectedInTime: '2026-08-23T21:00',
    actualInTime: '2026-08-23T20:45',
    reason: 'Robotics Hackathon & Hardware Lab Purchase',
    destination: 'City Tech District',
    guardianConsent: true,
    status: 'completed',
    qrData: 'PASS:GP-2026-0881|STUDENT:Alex Chen|ROLL:CSE2024-042|STATUS:VALID',
    approvedBy: 'Dr. Robert Stone',
    securityGuardOut: 'Officer David Ramirez',
    securityGuardIn: 'Officer David Ramirez',
    createdAt: '2026-08-23T09:15:00Z'
  },
  {
    id: 'gp_02',
    passNumber: 'GP-2026-0892',
    studentId: 'usr_student_2',
    studentName: 'Samira Patel',
    studentRollNo: 'ENV2024-018',
    roomNumber: 'A-104',
    blockName: 'Block A',
    type: 'weekend_leave',
    outTime: '2026-08-24T17:00',
    expectedInTime: '2026-08-26T20:00',
    reason: 'Family wedding ceremony',
    destination: 'Home Residence (San Francisco)',
    guardianConsent: true,
    status: 'approved',
    qrData: 'PASS:GP-2026-0892|STUDENT:Samira Patel|ROLL:ENV2024-018|STATUS:APPROVED',
    approvedBy: 'Dr. Robert Stone',
    createdAt: '2026-08-22T11:30:00Z'
  },
  {
    id: 'gp_03',
    passNumber: 'GP-2026-0905',
    studentId: 'usr_student_3',
    studentName: 'Marcus Vance',
    studentRollNo: 'MEC2023-089',
    roomNumber: 'C-001',
    blockName: 'Block C',
    type: 'emergency',
    outTime: '2026-08-23T16:00',
    expectedInTime: '2026-08-23T22:30',
    reason: 'Specialist Orthopedic Consultation',
    destination: 'University Medical Center',
    guardianConsent: true,
    status: 'checked_out',
    qrData: 'PASS:GP-2026-0905|STUDENT:Marcus Vance|ROLL:MEC2023-089|STATUS:ACTIVE_OUT',
    approvedBy: 'Prof. Sarah Jenkins',
    securityGuardOut: 'Officer David Ramirez',
    createdAt: '2026-08-23T13:00:00Z'
  }
];

export const SEED_VISITORS: VisitorPass[] = [
  {
    id: 'vis_01',
    visitorName: 'Elena Chen',
    visitorPhone: '+1 (555) 987-6543',
    visitorIdType: 'State Driver License',
    visitorIdNumber: 'DL-CA-993812',
    studentId: 'usr_student_1',
    studentName: 'Alex Chen',
    studentRollNo: 'CSE2024-042',
    studentRoom: 'A-102',
    relation: 'Mother',
    purpose: 'Dropping off winter clothes and ergonomic equipment',
    visitDate: '2026-08-23',
    inTime: '15:10',
    outTime: '17:30',
    status: 'completed',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    approvedByWarden: true,
    securityOfficer: 'Officer David Ramirez'
  },
  {
    id: 'vis_02',
    visitorName: 'Dr. Anita Roy',
    visitorPhone: '+1 (555) 234-8899',
    visitorIdType: 'Passport',
    visitorIdNumber: 'P-9920148',
    studentId: 'usr_student_2',
    studentName: 'Samira Patel',
    studentRollNo: 'ENV2024-018',
    studentRoom: 'A-104',
    relation: 'Aunt / Mentor',
    purpose: 'Academic project mentorship review',
    visitDate: '2026-08-23',
    inTime: '16:45',
    status: 'checked_in',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    approvedByWarden: true,
    securityOfficer: 'Officer David Ramirez'
  }
];

export const SEED_COMPLAINTS: Complaint[] = [
  {
    id: 'cmp_01',
    ticketNumber: 'TKT-2026-042',
    studentId: 'usr_student_1',
    studentName: 'Alex Chen',
    studentRollNo: 'CSE2024-042',
    blockName: 'Block A - Green Oasis',
    roomNumber: 'A-102',
    category: 'accessibility',
    priority: 'urgent_accessibility',
    title: 'Ramp handrail loose at entrance to Block A lobby',
    description: 'The stainless steel handrail along the West accessibility ramp has become wobbly, creating an instability hazard for wheelchair transfers.',
    imageUrl: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?w=600&auto=format&fit=crop&q=80',
    status: 'in_progress',
    assignedTo: 'Tom Bradley',
    assignedStaffId: 'usr_maint_1',
    staffNotes: 'Inspected mounting brackets. Replacing anchor bolts and torque tightening today at 14:00.',
    createdAt: '2026-08-22T08:30:00Z',
    updatedAt: '2026-08-23T09:00:00Z'
  },
  {
    id: 'cmp_02',
    ticketNumber: 'TKT-2026-043',
    studentId: 'usr_student_2',
    studentName: 'Samira Patel',
    studentRollNo: 'ENV2024-018',
    blockName: 'Block A - Green Oasis',
    roomNumber: 'A-104',
    category: 'plumbing',
    priority: 'medium',
    title: 'Greywater tap aerator dripping slowly in bathroom',
    description: 'Slight dripping at the sink fixture, losing approximately 1 litre per hour. Need washer gasket replacement.',
    imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&auto=format&fit=crop&q=80',
    status: 'submitted',
    assignedTo: 'Tom Bradley',
    assignedStaffId: 'usr_maint_1',
    createdAt: '2026-08-23T07:15:00Z',
    updatedAt: '2026-08-23T07:15:00Z'
  },
  {
    id: 'cmp_03',
    ticketNumber: 'TKT-2026-039',
    studentId: 'usr_student_3',
    studentName: 'Marcus Vance',
    studentRollNo: 'MEC2023-089',
    blockName: 'Block C - Horizon',
    roomNumber: 'C-001',
    category: 'electrical',
    priority: 'high',
    title: 'Smart LED dimmer switch faulty in study area',
    description: 'The smart LED controller flickers and loses Wi-Fi sync when running on low brightness mode.',
    status: 'resolved',
    assignedTo: 'Tom Bradley',
    assignedStaffId: 'usr_maint_1',
    staffNotes: 'Replaced with new Zigbee low-draw LED controller module. Tested with student.',
    resolutionImageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80',
    resolvedAt: '2026-08-22T16:20:00Z',
    rating: 5,
    feedback: 'Prompt and very respectful technician! Works flawlessly now.',
    createdAt: '2026-08-21T10:00:00Z',
    updatedAt: '2026-08-22T16:25:00Z'
  }
];

export const SEED_FEES: FeeInvoice[] = [
  {
    id: 'inv_01',
    invoiceNumber: 'INV-SEM1-2026-042',
    studentId: 'usr_student_1',
    studentName: 'Alex Chen',
    studentRollNo: 'CSE2024-042',
    roomNumber: 'A-102',
    semester: 'Fall Semester 2026',
    dueDate: '2026-09-15',
    items: [
      { name: 'Eco-Wing Double Room Rent (5 Months)', category: 'room_rent', amount: 2250 },
      { name: 'Zero-Waste Organic Mess Meal Plan', category: 'mess_dues', amount: 1200 },
      { name: 'Rooftop Solar & Eco-Infrastructure Fund', category: 'eco_sustainability_fund', amount: 150 },
      { name: 'Security & Key Deposit (Refundable)', category: 'security_deposit', amount: 300 }
    ],
    totalAmount: 3900,
    discountOrSubsidy: 300, // Inclusive Living Accessibility Grant
    finalAmount: 3600,
    paidAmount: 3600,
    status: 'paid',
    paymentDate: '2026-08-10',
    paymentMethod: 'Campus Stripe Cloud Pay',
    transactionId: 'TXN_ECO_9928174291',
    receiptUrl: 'https://ecohostel.campus.edu/receipts/TXN_ECO_9928174291.pdf'
  },
  {
    id: 'inv_02',
    invoiceNumber: 'INV-SEM1-2026-018',
    studentId: 'usr_student_2',
    studentName: 'Samira Patel',
    studentRollNo: 'ENV2024-018',
    roomNumber: 'A-104',
    semester: 'Fall Semester 2026',
    dueDate: '2026-09-15',
    items: [
      { name: 'Standard Double Room Rent (5 Months)', category: 'room_rent', amount: 1900 },
      { name: 'Vegan Farm-to-Table Mess Plan', category: 'mess_dues', amount: 1100 },
      { name: 'Campus Eco-Initiatives & Composting', category: 'eco_sustainability_fund', amount: 100 },
      { name: 'Security Deposit', category: 'security_deposit', amount: 300 }
    ],
    totalAmount: 3400,
    discountOrSubsidy: 150, // Green Leader Eco-Point Rebate
    finalAmount: 3250,
    paidAmount: 1625,
    status: 'partial',
    paymentDate: '2026-08-15',
    paymentMethod: 'Cloud Bank Transfer',
    transactionId: 'TXN_ECO_881920311'
  },
  {
    id: 'inv_03',
    invoiceNumber: 'INV-SEM1-2026-089',
    studentId: 'usr_student_3',
    studentName: 'Marcus Vance',
    studentRollNo: 'MEC2023-089',
    roomNumber: 'C-001',
    semester: 'Fall Semester 2026',
    dueDate: '2026-09-01',
    items: [
      { name: 'Universal Accessible Suite Rent (5 Months)', category: 'room_rent', amount: 2000 },
      { name: 'Nutritional Meal Plan & Diet Support', category: 'mess_dues', amount: 1200 },
      { name: 'Accessible Amenities Maintenance Fund', category: 'maintenance', amount: 100 }
    ],
    totalAmount: 3300,
    discountOrSubsidy: 500, // University Disability Support Fellowship
    finalAmount: 2800,
    paidAmount: 0,
    status: 'unpaid'
  }
];

export const SEED_MESS_MENUS: MessDayMenu[] = [
  {
    id: 'menu_mon',
    dayOfWeek: 'Monday',
    date: '2026-08-24',
    breakfast: {
      time: '07:30 - 09:30 AM',
      items: [
        { name: 'Oatmeal Porridge & Local Chia Berry Bowl', description: 'Organic rolled oats with flax seeds and local berries', dietary: ['vegan', 'high_protein'], caloriesApprox: 380, carbonScore: 'low' },
        { name: 'Steamed South-Indian Idli with Sambhar & Coconut Chutney', description: 'Fermented lentil cakes with vegetable stew', dietary: ['vegetarian', 'gluten_free', 'diabetic_friendly'], caloriesApprox: 320, carbonScore: 'low' },
        { name: 'Fresh Seasonal Farm Fruit Juice / Soy Milk', description: 'Cold pressed without added refined sugars', dietary: ['vegan'], caloriesApprox: 120, carbonScore: 'low' }
      ]
    },
    lunch: {
      time: '12:30 - 02:30 PM',
      items: [
        { name: 'Brown Rice Pilaf & High-Protein Lentil Dal Makhani', description: 'Slow cooked black lentils with whole spices', dietary: ['vegetarian', 'gluten_free', 'high_protein'], caloriesApprox: 540, carbonScore: 'low' },
        { name: 'Roasted Seasonal Organic Vegetables & Tofu Stir-Fry', description: 'Crisp bell peppers, broccoli and marinated tofu in ginger glaze', dietary: ['vegan', 'gluten_free'], caloriesApprox: 290, carbonScore: 'low' },
        { name: 'Live Salad Bar & Probiotic Greek Curd', description: 'Microgreens, chickpeas, cucumbers and fresh yoghurt', dietary: ['vegetarian', 'diabetic_friendly'], caloriesApprox: 180, carbonScore: 'low' }
      ]
    },
    snacks: {
      time: '05:00 - 06:15 PM',
      items: [
        { name: 'Baked Spiced Sweet Potato Wedges & Herbal Green Tea', description: 'Air fried with rosemary and pink salt', dietary: ['vegan', 'gluten_free'], caloriesApprox: 210, carbonScore: 'low' }
      ]
    },
    dinner: {
      time: '07:30 - 09:45 PM',
      items: [
        { name: 'Multigrain Handmade Flatbreads (Rotis)', description: 'Millet and whole wheat stoneground flour', dietary: ['vegan', 'diabetic_friendly'], caloriesApprox: 190, carbonScore: 'low' },
        { name: 'Paneer / Tofu Tikka Masala with Spinach Greens', description: 'Rich tomato gravy enriched with fresh spinach puree', dietary: ['vegetarian', 'gluten_free', 'high_protein'], caloriesApprox: 420, carbonScore: 'low' },
        { name: 'Clear Vegetable Herb Consommé & Fruit Popsicle', description: 'Light organic vegetable broth infused with basil', dietary: ['vegan', 'gluten_free'], caloriesApprox: 90, carbonScore: 'low' }
      ]
    },
    specialNutritionHighlight: '100% farm-sourced within 50km radius. 0g trans fats.',
    waterSavedFromCompostLitres: 450
  },
  {
    id: 'menu_tue',
    dayOfWeek: 'Tuesday',
    date: '2026-08-25',
    breakfast: {
      time: '07:30 - 09:30 AM',
      items: [
        { name: 'Spinach & Herb Scramble (Egg / Tofu) on Sourdough', description: 'High-protein scramble with roasted tomatoes', dietary: ['vegetarian', 'high_protein'], caloriesApprox: 410, carbonScore: 'low' },
        { name: 'Almond Granola with Probiotic Yogurt', description: 'Housemade crunchy oats and almond flakes', dietary: ['vegetarian'], caloriesApprox: 340, carbonScore: 'low' }
      ]
    },
    lunch: {
      time: '12:30 - 02:30 PM',
      items: [
        { name: 'Quinoa & Black Bean Burrito Bowl', description: 'Cilantro lime quinoa, roasted corn and guacamole', dietary: ['vegan', 'gluten_free', 'high_protein'], caloriesApprox: 580, carbonScore: 'low' },
        { name: 'Chilled Cucumber Mint Gazpacho', description: 'Refreshing summer soup rich in electrolytes', dietary: ['vegan', 'gluten_free'], caloriesApprox: 110, carbonScore: 'low' }
      ]
    },
    snacks: {
      time: '05:00 - 06:15 PM',
      items: [
        { name: 'Steamed Corn with Lemon Paprika & Masala Chai', description: 'Fresh sweet corn kernels with citrus zest', dietary: ['vegan', 'gluten_free'], caloriesApprox: 160, carbonScore: 'low' }
      ]
    },
    dinner: {
      time: '07:30 - 09:45 PM',
      items: [
        { name: 'Mediterranean Herb Crusted Bake & Couscous', description: 'Aubergines, chickpeas and sun-dried tomatoes', dietary: ['vegan', 'high_protein'], caloriesApprox: 490, carbonScore: 'low' },
        { name: 'Organic Lentil Soup & Warm Garlic Flatbread', description: 'Golden turmeric lentil soup', dietary: ['vegan'], caloriesApprox: 260, carbonScore: 'low' }
      ]
    },
    specialNutritionHighlight: 'High plant-based protein day. Zero food waste audit.',
    waterSavedFromCompostLitres: 520
  }
];

export const SEED_REBATES: MessRebate[] = [
  {
    id: 'reb_01',
    studentId: 'usr_student_2',
    studentName: 'Samira Patel',
    studentRollNo: 'ENV2024-018',
    fromDate: '2026-08-24',
    toDate: '2026-08-26',
    totalDays: 3,
    reason: 'Attending National Environmental Youth Summit (Weekend Leave)',
    status: 'approved',
    rebateAmount: 24, // $8/day mess meal credit
    approvedBy: 'Chef Aravind Menon',
    createdAt: '2026-08-22T14:00:00Z'
  }
];

export const SEED_FEEDBACKS: MessFeedback[] = [
  {
    id: 'fb_01',
    studentId: 'usr_student_1',
    studentName: 'Alex Chen',
    date: '2026-08-23',
    mealType: 'lunch',
    foodQualityRating: 5,
    hygieneRating: 5,
    ecoFootprintRating: 5,
    comments: 'The farm salad bar was exceptionally fresh and the compost sorting station was well labeled!',
    createdAt: '2026-08-23T13:40:00Z'
  }
];

export const SEED_ACCESSIBILITY_REQUESTS: AccessibilityRequest[] = [
  {
    id: 'acc_01',
    ticketId: 'ACC-2026-012',
    studentId: 'usr_student_3',
    studentName: 'Marcus Vance',
    studentRollNo: 'MEC2023-089',
    studentContact: '+1 (555) 456-7890',
    requestType: 'ground_floor_allocation',
    description: 'Requires permanent ground floor room in Block C with motorized wheelchair clearance and wide entrance.',
    urgency: 'critical',
    status: 'fulfilled',
    assignedCoordinator: 'Prof. Sarah Jenkins',
    actionPlan: 'Allocated Suite C-001 with custom roll-in shower and ramp proximity.',
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-12T14:00:00Z'
  },
  {
    id: 'acc_02',
    ticketId: 'ACC-2026-019',
    studentId: 'usr_student_1',
    studentName: 'Alex Chen',
    studentRollNo: 'CSE2024-042',
    studentContact: '+1 (555) 234-5678',
    requestType: 'wheelchair_ramp_assist',
    description: 'Handrail reinforcement along Block A main pathway ramp.',
    urgency: 'important',
    status: 'under_review',
    assignedCoordinator: 'Dr. Robert Stone',
    actionPlan: 'Dispatched maintenance ticket TKT-2026-042 to Tom Bradley.',
    createdAt: '2026-08-22T08:35:00Z',
    updatedAt: '2026-08-22T10:00:00Z'
  },
  {
    id: 'acc_03',
    ticketId: 'ACC-2026-024',
    studentId: 'usr_st_blind_1',
    studentName: 'Maya Thorne',
    studentRollNo: 'LIT2024-007',
    studentContact: '+1 (555) 777-9911',
    requestType: 'tactile_braille_guide',
    description: 'Installation of high-contrast tactile pathway strips and braille lift indicators in Block B.',
    urgency: 'important',
    status: 'approved',
    assignedCoordinator: 'Prof. Sarah Jenkins',
    actionPlan: 'Approved by university accessibility budget. Installation scheduled for Friday.',
    createdAt: '2026-08-20T11:00:00Z',
    updatedAt: '2026-08-21T16:00:00Z'
  }
];

export const SEED_SUSTAINABILITY: SustainabilityMetric[] = [
  {
    id: 'sust_01',
    timestamp: '2026-08-23T12:00:00Z',
    date: '2026-08-23',
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    electricityKwh: 340,
    solarGeneratedKwh: 290,
    waterConsumptionLitres: 4200,
    rainwaterHarvestedLitres: 2800,
    wasteCompostedKg: 45,
    wasteRecycledKg: 38,
    wasteLandfillKg: 8,
    carbonOffsetKg: 215,
    greenPointsAwarded: 1250
  },
  {
    id: 'sust_02',
    timestamp: '2026-08-23T12:00:00Z',
    date: '2026-08-23',
    blockId: 'blk_b',
    blockName: 'Block B - Harmony',
    electricityKwh: 410,
    solarGeneratedKwh: 180,
    waterConsumptionLitres: 5100,
    rainwaterHarvestedLitres: 1900,
    wasteCompostedKg: 32,
    wasteRecycledKg: 42,
    wasteLandfillKg: 14,
    carbonOffsetKg: 140,
    greenPointsAwarded: 890
  },
  {
    id: 'sust_03',
    timestamp: '2026-08-23T12:00:00Z',
    date: '2026-08-23',
    blockId: 'blk_c',
    blockName: 'Block C - Horizon (Accessible)',
    electricityKwh: 220,
    solarGeneratedKwh: 165,
    waterConsumptionLitres: 2900,
    rainwaterHarvestedLitres: 2100,
    wasteCompostedKg: 28,
    wasteRecycledKg: 26,
    wasteLandfillKg: 5,
    carbonOffsetKg: 130,
    greenPointsAwarded: 1100
  },
  {
    id: 'sust_04',
    timestamp: '2026-08-23T12:00:00Z',
    date: '2026-08-23',
    blockId: 'blk_d',
    blockName: 'Block D - Pioneer',
    electricityKwh: 290,
    solarGeneratedKwh: 140,
    waterConsumptionLitres: 3400,
    rainwaterHarvestedLitres: 1600,
    wasteCompostedKg: 24,
    wasteRecycledKg: 30,
    wasteLandfillKg: 11,
    carbonOffsetKg: 105,
    greenPointsAwarded: 760
  }
];

export const SEED_ECO_SCORES: WingEcoScore[] = [
  {
    blockId: 'blk_a',
    blockName: 'Block A - Green Oasis',
    rank: 1,
    totalGreenPoints: 14850,
    energySavedPercent: 38.4,
    waterConservationLitres: 42000,
    wasteDiversionRate: 91.2,
    badge: 'Eco Champion 🌿'
  },
  {
    blockId: 'blk_c',
    blockName: 'Block C - Horizon',
    rank: 2,
    totalGreenPoints: 12400,
    energySavedPercent: 32.1,
    waterConservationLitres: 36500,
    wasteDiversionRate: 88.5,
    badge: 'Solar Pioneer ☀️'
  },
  {
    blockId: 'blk_b',
    blockName: 'Block B - Harmony',
    rank: 3,
    totalGreenPoints: 9800,
    energySavedPercent: 24.6,
    waterConservationLitres: 28000,
    wasteDiversionRate: 82.0,
    badge: 'Zero-Waste Silver ♻️'
  },
  {
    blockId: 'blk_d',
    blockName: 'Block D - Pioneer',
    rank: 4,
    totalGreenPoints: 8350,
    energySavedPercent: 19.8,
    waterConservationLitres: 22400,
    wasteDiversionRate: 77.4,
    badge: 'Green Contributor 🌱'
  }
];

export const SEED_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_01',
    roleTarget: 'all',
    title: 'Inter-Block Solar Savings Challenge Activated!',
    message: 'The annual Eco-Campus trophy challenge is live. Turn off standby devices to earn green badges for your wing.',
    type: 'sustainability',
    isRead: false,
    createdAt: '2026-08-23T08:00:00Z',
    actionLink: 'sustainability'
  },
  {
    id: 'notif_02',
    roleTarget: 'student',
    title: 'Digital Curfew Gate Pass System',
    message: 'All evening leaves after 21:00 must be scanned via QR code at Gate #1 security turnstile.',
    type: 'gatepass',
    isRead: false,
    createdAt: '2026-08-23T07:30:00Z',
    actionLink: 'attendance'
  },
  {
    id: 'notif_03',
    userId: 'usr_student_1',
    title: 'Maintenance Ticket Update: TKT-2026-042',
    message: 'Tom Bradley has begun servicing the ramp handrail at Block A entrance.',
    type: 'maintenance',
    isRead: true,
    createdAt: '2026-08-22T14:30:00Z',
    actionLink: 'complaints'
  },
  {
    id: 'notif_04',
    roleTarget: 'warden',
    title: 'New Accessibility Request Pending Review',
    message: 'Student Maya Thorne requested tactile signage in Block B corridor.',
    type: 'urgent',
    isRead: false,
    createdAt: '2026-08-21T11:15:00Z',
    actionLink: 'accessibility'
  }
];

export const SEED_UML_DOCS: UMLDiagramDoc[] = [
  {
    id: 'uml_use_case',
    type: 'use_case',
    title: '1. Use Case Diagram - Multi-Actor System Model',
    description: 'Captures behavioral requirements, primary/secondary actors, and functional scopes (Room Allocation, Gate Pass, Eco-Monitoring, Accessibility Accommodations, Complaints & Invoicing) with <<include>> and <<extend>> relationships.',
    actorsOrEntities: ['Student', 'Warden', 'Hostel Admin', 'Security Officer', 'Maintenance Staff', 'Mess Manager / Chef', 'Cloud Storage / Firestore'],
    keyPrinciples: [
      'Role-based access boundary encapsulation',
      'Actor specialization and privilege tiers',
      'Decomposition of emergency & special assistance paths',
      'Automated event triggers for security gate clearance'
    ],
    diagramCodeText: `
@startuml
left to right direction
skinparam packageStyle rectangle
skinparam roundcorner 8
skinparam handwritten false
skinparam monochrome false
skinparam shadowing true

actor "Student" as student #0ea5e9
actor "Warden" as warden #10b981
actor "Admin" as admin #6366f1
actor "Security Officer" as security #f59e0b
actor "Maintenance Staff" as maint #ec4899
actor "Mess Staff" as mess #14b8a6

rectangle "Smart Hostel Management Cloud System" {
  usecase "Authenticate (Firebase Auth)" as UC_Auth
  usecase "View Profile & Digital ID" as UC_Profile
  usecase "Apply / Swap Room Allocation" as UC_RoomApply
  usecase "Approve Room Allotment" as UC_RoomApprove
  usecase "Apply for Digital Gate Pass" as UC_GatePass
  usecase "Scan QR & Verify In/Out Entry" as UC_ScanQR
  usecase "Submit Maintenance Complaint" as UC_Complaint
  usecase "Upload Photographic Evidence" as UC_UploadPhoto
  usecase "Dispatch & Resolve Ticket" as UC_ResolveTicket
  usecase "Submit Accessibility Request" as UC_AccessRequest
  usecase "Track Real-time Eco Metrics (Water/Solar/Waste)" as UC_EcoTrack
  usecase "View & Pay Fee Invoices" as UC_FeePay
  usecase "Publish Mess Menu & Log Food Waste" as UC_MessManage
  usecase "Apply Mess Rebate (Leave)" as UC_MessRebate
  usecase "Generate Analytical Audits & Reports" as UC_Reports
}

student --> UC_Auth
student --> UC_Profile
student --> UC_RoomApply
student --> UC_GatePass
student --> UC_Complaint
student --> UC_AccessRequest
student --> UC_FeePay
student --> UC_MessRebate
student --> UC_EcoTrack

UC_Complaint ..> UC_UploadPhoto : <<extend>>
UC_GatePass ..> UC_ScanQR : <<include>>

warden --> UC_Auth
warden --> UC_RoomApprove
warden --> UC_AccessRequest
warden --> UC_Reports

security --> UC_Auth
security --> UC_ScanQR

maint --> UC_Auth
maint --> UC_ResolveTicket

mess --> UC_Auth
mess --> UC_MessManage

admin --> UC_Auth
admin --> UC_Reports
admin --> UC_EcoTrack
@enduml
`
  },
  {
    id: 'uml_class',
    type: 'class',
    title: '2. Class Diagram - OOAD Domain & Entity Model',
    description: 'Comprehensive Object-Oriented Domain Model depicting abstract base classes, concrete role classes, domain aggregate roots (HostelBlock, Room, Allocation, GatePass, Complaint, Invoice, SustainabilityRecord), multiplicity associations, and public API interfaces.',
    actorsOrEntities: ['User (Abstract)', 'Student', 'Warden', 'SecurityOfficer', 'MaintenanceStaff', 'MessManager', 'HostelBlock', 'Room', 'Bed', 'GatePass', 'Complaint', 'FeeInvoice', 'AccessibilityRequest', 'SustainabilityMetric', 'MessMenu'],
    keyPrinciples: [
      'Encapsulation and strict typing',
      'Inheritance hierarchy from base User domain model',
      'Composition: HostelBlock has 1..* Rooms; Room has 1..* Beds',
      'Aggregation: RoomAllocation connects Student and Room without lifecycle ownership',
      'Open-Closed Principle: Pluggable accommodation and sustainability metric calculators'
    ],
    diagramCodeText: `
@startuml
abstract class User {
  +String id
  +String email
  +String name
  +UserRole role
  +String phone
  +String avatarUrl
  +DateTime createdAt
  +Boolean isVerified
  +login(): Boolean
  +logout(): void
  +resetPassword(email: String): Boolean
}

class Student {
  +String rollNo
  +String department
  +String blockId
  +String roomNumber
  +String bedNumber
  +EmergencyContact emergencyContact
  +List<String> accessibilityNeeds
  +applyRoomAllocation(pref: RoomPreference): AllocationId
  +requestGatePass(reason: String, outTime: DateTime): GatePass
  +lodgeComplaint(category: String, photo: StorageUrl): TicketId
  +payFee(invoiceId: String, method: String): Receipt
  +requestDietaryAssistance(type: String): RequestId
}

class Warden {
  +String department
  +List<String> assignedBlocks
  +approveAllocation(allocationId: String): Boolean
  +approveGatePass(passId: String): Boolean
  +reviewAccessibilityRequest(reqId: String): ActionPlan
  +generateDisciplinaryReport(): Report
}

class SecurityOfficer {
  +String gatePostId
  +scanGatePass(qrPayload: String): VerificationResult
  +recordEntryExit(studentId: String, direction: EntryExit): LogId
  +registerVisitor(visitor: VisitorData): VisitorBadge
}

class MaintenanceStaff {
  +String tradeSpecialty
  +acceptTicket(ticketId: String): void
  +updateProgress(ticketId: String, notes: String): void
  +completeTicket(ticketId: String, proofImg: StorageUrl): void
}

class MessStaff {
  +String culinaryStation
  +updateWeeklyMenu(menu: MessMenu): void
  +logFoodWaste(compostKg: Float, waterSaved: Float): void
  +approveMessRebate(rebateId: String): void
}

User <|-- Student
User <|-- Warden
User <|-- SecurityOfficer
User <|-- MaintenanceStaff
User <|-- MessStaff

class HostelBlock {
  +String id
  +String name
  +String code
  +Int totalFloors
  +Boolean isAccessibleWing
  +Float solarCapacityKw
  +Int ecoRating
  +calculateOccupancy(): Float
  +getNetZeroCarbonStatus(): Float
}

class Room {
  +String id
  +String roomNumber
  +Int floor
  +Int capacity
  +Int occupiedCount
  +RoomType type
  +Boolean isAccessible
  +RoomStatus status
  +Float monthlyRent
  +addBed(bed: Bed): void
  +isAvailable(): Boolean
}

class Bed {
  +String id
  +String bedNumber
  +Boolean isOccupied
  +String occupantId
}

HostelBlock "1" *-- "1..*" Room : contains
Room "1" *-- "1..*" Bed : comprises

class GatePass {
  +String id
  +String passNumber
  +PassType type
  +DateTime outTime
  +DateTime expectedInTime
  +String qrData
  +PassStatus status
  +validateCurfew(): Boolean
  +markExit(officer: String): void
  +markReturn(officer: String): void
}

class Complaint {
  +String id
  +String ticketNumber
  +Category category
  +Priority priority
  +String description
  +String imageUrl
  +TicketStatus status
  +assignTechnician(tech: MaintenanceStaff): void
  +resolve(proof: String): void
}

class AccessibilityRequest {
  +String id
  +String ticketId
  +AccommodationType requestType
  +String description
  +UrgencyLevel urgency
  +RequestStatus status
  +assignCoordinator(warden: Warden): void
  +fulfill(notes: String): void
}

class SustainabilityMetric {
  +String id
  +DateTime timestamp
  +Float electricityKwh
  +Float solarGeneratedKwh
  +Float waterConsumptionLitres
  +Float wasteCompostedKg
  +Float carbonOffsetKg
  +calculateGreenPoints(): Int
}

Student "1" --> "0..*" GatePass : generates
Student "1" --> "0..*" Complaint : lodges
Student "1" --> "0..*" AccessibilityRequest : requests
HostelBlock "1" --> "0..*" SustainabilityMetric : telemetry
@enduml
`
  },
  {
    id: 'uml_activity',
    type: 'activity',
    title: '3. Activity Diagram - Digital Curfew & Gate Pass Clearance',
    description: 'Detailed control-flow representing Student submission, automated rule checking, Warden authorization, QR encryption, Gate Turnstile verification by Security, and Cloud Audit logging.',
    actorsOrEntities: ['Student Flow', 'Warden Authorization Gate', 'Security Physical Validation', 'Firestore Cloud Trigger'],
    keyPrinciples: [
      'Decision branches for curfew violation risk',
      'Automated parent / guardian consent validation',
      'Time-bounded QR pass tokenization',
      'Fork/join concurrency for notification and audit logs'
    ],
    diagramCodeText: `
@startuml
start
:Student initiates Gate Pass request in Portal;
:Fill out destination, departure time, return curfew & reason;
if (Is Departure after 21:00 or Multi-day leave?) then (Yes)
  :Require Guardian Consent Confirmation;
  :Route ticket to Warden Queue;
  if (Warden reviews and approves?) then (Approved)
    :Update Status = 'APPROVED';
  else (Rejected)
    :Notify Student with rejection rationale;
    stop
  endif
else (No - Routine Day Pass)
  :Automated rule engine verifies eligibility;
  :Auto-approve Pass;
endif

:Generate encrypted QR Pass Token (Cloud Firestore);
:Push in-app pass to Student Mobile Wallet;

|Security Officer at Gate 1|
:Student arrives at Turnstile and presents QR Code;
:Security scans pass via EcoHostel Scanner;
if (Pass Status Valid & Timestamp in allowable window?) then (Pass Valid)
  :Log Out-Time timestamp into Cloud Audit Trail;
  :Open Security Turnstile Barrier;
  :Mark Pass Status = 'CHECKED_OUT';
else (Invalid / Expired / Unapproved)
  :Sound alert & flag security station;
  :Deny exit & register manual incident;
  stop
endif

|Return Verification|
:Student returns to campus gate;
:Security rescans QR code / Enters Roll Number;
:Verify return is within designated curfew time;
if (Returned before Expected Curfew?) then (On-Time)
  :Record Check-In timestamp;
  :Mark Pass Status = 'COMPLETED';
else (Late Curfew Violation)
  :Record Overdue In-Time;
  :Flag Attendance Record as 'LATE_ENTRY';
  :Automated alert pushed to Warden dashboard;
endif
stop
@enduml
`
  },
  {
    id: 'uml_sequence',
    type: 'sequence',
    title: '4. Sequence Diagram - Maintenance Complaint Lifecycle with Image Storage',
    description: 'Inter-object message passing sequence between Student UI, Firebase Cloud Storage bucket, Firestore Database Engine, Maintenance Staff Dashboard, and Real-time Notification Listener.',
    actorsOrEntities: ['Student (Client UI)', 'Firebase Storage', 'Cloud Firestore', 'Warden/Admin Dispatch', 'Maintenance Staff UI'],
    keyPrinciples: [
      'Asynchronous binary image upload to Cloud Storage',
      'Immutable database ticket generation with storage URL reference',
      'Real-time snapshot event dispatch to technician',
      'Resolution feedback loop and student rating handshake'
    ],
    diagramCodeText: `
@startuml
autonumber
actor "Student" as ST #0ea5e9
boundary "Complaints UI" as UI
control "Storage Controller" as STG #f59e0b
database "Firebase Firestore" as DB #10b981
control "Notification Service" as NOTIF #6366f1
actor "Maintenance Tech" as TECH #ec4899

ST -> UI: Submit Complaint (Title, Category, Urgency, Photo)
activate UI
UI -> STG: uploadComplaintImage(imageBlob)
activate STG
STG --> UI: return storageDownloadUrl
deactivate STG

UI -> DB: createDoc("complaints", {ticketNumber, category, priority, imageUrl, status: 'SUBMITTED'})
activate DB
DB --> UI: return complaintId
deactivate DB

UI -> NOTIF: dispatchNewTicketEvent(complaintId)
activate NOTIF
NOTIF -> TECH: Push Notification: "Urgent Maintenance / Accessibility Ticket"
deactivate NOTIF

UI --> ST: Display confirmation toast & Ticket #
deactivate UI

TECH -> DB: queryDoc("complaints", {assignedStaff: myId})
activate DB
DB --> TECH: return ticketDetails & imageUrl
deactivate DB

TECH -> DB: updateDoc(complaintId, {status: 'IN_PROGRESS', staffNotes: 'Inspecting site'})
activate DB
DB --> TECH: updatedOk
deactivate DB

note over TECH: Technician repairs fixture on site

TECH -> STG: uploadResolutionProof(repairPhotoBlob)
activate STG
STG --> TECH: return proofImageUrl
deactivate STG

TECH -> DB: updateDoc(complaintId, {status: 'RESOLVED', resolutionImageUrl: proofImageUrl, resolvedAt: now()})
activate DB
DB --> NOTIF: trigger onDocumentUpdate listener
deactivate DB

NOTIF -> ST: "Ticket Resolved! Please rate technician service."
ST -> DB: submitRating(complaintId, rating: 5, feedback: "Excellent job")
@enduml
`
  },
  {
    id: 'uml_component',
    type: 'component',
    title: '5. Component Diagram - Cloud Architecture & Subsystems',
    description: 'High-level software component breakdown illustrating modular separation: UI Presentation Layer, Authentication Subsystem, Domain Service Layer, Cloud Persistence Layer, and Eco-Telemetry Analytics Engine.',
    actorsOrEntities: ['React Client Components', 'Auth Context / Guard', 'Firestore DB Service', 'Firebase Storage Engine', 'Eco Analytics Engine', 'Export & Printing Subsystem'],
    keyPrinciples: [
      'High cohesion and low coupling across presentation and cloud services',
      'Client-side domain services acting as facade to Firestore and Storage',
      'Reactive state management with optimistic UI updates',
      'Isolated sustainability compute engine for telemetry calculations'
    ],
    diagramCodeText: `
@startuml
package "Client Presentation Layer (React + Tailwind + TypeScript)" {
  [Header & Navigation Bar] as COMP_Nav
  [Dashboard Subsystem] as COMP_Dash
  [Room Allocation Matrix] as COMP_Rooms
  [Attendance & QR Gate Pass] as COMP_Gate
  [Complaints & Photo Upload] as COMP_Cmp
  [Mess & Nutrition Planner] as COMP_Mess
  [Accessibility Accommodations] as COMP_Access
  [Eco-Campus Telemetry & Gamification] as COMP_Eco
  [Fee & Invoice Billing Engine] as COMP_Fee
  [UML Architecture Studio] as COMP_UML
}

package "Client Core Services & Context" {
  [AuthContext & Role Guard] as SVC_Auth
  [Firestore Data Access Layer (db.ts)] as SVC_DB
  [QR Code Generation & Scanner Engine] as SVC_QR
  [PDF/Print Receipt Generator] as SVC_Report
}

package "Google Cloud / Firebase Backend Platform" {
  cloud "Firebase Authentication" as CLOUD_Auth {
    [User Directory & JWT Token Broker]
  }
  cloud "Cloud Firestore Multi-Region NoSQL" as CLOUD_DB {
    [users]
    [hostel_blocks]
    [rooms]
    [allocations]
    [gate_passes]
    [complaints]
    [sustainability_metrics]
    [mess_menus]
    [fee_invoices]
    [accessibility_requests]
  }
  cloud "Firebase Cloud Storage" as CLOUD_Storage {
    [complaint_photos/]
    [visitor_id_badges/]
    [receipt_docs/]
  }
}

COMP_Nav --> SVC_Auth
COMP_Dash --> SVC_DB
COMP_Rooms --> SVC_DB
COMP_Gate --> SVC_QR
COMP_Gate --> SVC_DB
COMP_Cmp --> SVC_DB
COMP_Cmp --> CLOUD_Storage
COMP_Fee --> SVC_Report
COMP_Fee --> SVC_DB
COMP_Eco --> SVC_DB
COMP_Access --> SVC_DB

SVC_Auth --> CLOUD_Auth
SVC_DB --> CLOUD_DB
@enduml
`
  },
  {
    id: 'uml_deployment',
    type: 'deployment',
    title: '6. Deployment Diagram - Physical Cloud Infrastructure',
    description: 'Hardware, client nodes, CDN edge caches, Google Cloud Run runtime instance, Firebase Serverless Firestore multi-region cluster, and Google Cloud Storage buckets.',
    actorsOrEntities: ['Resident Smartphone / Mobile PWA', 'Campus Workstation (Warden/Admin/Security)', 'Google Cloud Edge Global CDN', 'Google Cloud Run Managed Container (Node/Vite SSR/SPA)', 'Firestore Managed NoSQL Database Cluster', 'Cloud Storage Multi-Regional Bucket'],
    keyPrinciples: [
      'Zero local MySQL / PHP server dependency; 100% Serverless Cloud Infrastructure',
      'End-to-end TLS 1.3 encryption for student privacy & FERPA/GDPR compliance',
      'Automatic multi-region replication with 99.99% SLA availability',
      'Edge caching of responsive static assets for sub-50ms render latency'
    ],
    diagramCodeText: `
@startuml
skinparam node-shadowing true

node "Client Device: Student Smartphone / Mobile PWA" <<device>> {
  artifact "Mobile Browser (PWA Web App)" as MobClient
}

node "Client Device: Campus Administration & Gate PC" <<device>> {
  artifact "Desktop Browser (Chrome / Edge / Safari)" as DeskClient
}

node "Google Cloud Platform - Edge Global CDN" <<network>> {
  artifact "SSL/TLS 1.3 Termination & Cache Layer" as CDN
}

node "Google Cloud Run / Hosting Runtime" <<executionEnvironment>> {
  node "Container Instance (Node.js 22 & Vite Express Engine)" {
    artifact "Compiled React 19 SPA Bundle (HTML5, JS, CSS)" as WebArtifact
    artifact "Firebase Client SDK 11.x" as FirebaseSDK
  }
}

node "Google Cloud Multi-Region Cluster" <<cloud>> {
  database "Firebase Cloud Firestore" as FirestoreCluster {
    folder "Database ID: ai-studio-d4aafd52" {
      artifact "Document Stores (JSON Collections)" as DataStore
      artifact "Firestore Security Rules" as Rules
    }
  }

  storage "Google Cloud Storage Bucket" as StorageBucket {
    folder "Bucket: gen-lang-client-0160145688.firebasestorage.app" {
      artifact "Complaint Media & Resolution Proofs" as MediaStore
      artifact "Student Digital Identity Passes" as IDStore
    }
  }

  node "Firebase Auth Identity Broker" as AuthBroker {
    artifact "OAuth 2.0 & Email/Password Realm" as IdentityRealm
  }
}

MobClient -- CDN : HTTPS / WSS
DeskClient -- CDN : HTTPS / WSS
CDN -- WebArtifact : Serves Cached Static Assets
FirebaseSDK ..> AuthBroker : Identity Handshake
FirebaseSDK ..> FirestoreCluster : Realtime gRPC / WebSockets
FirebaseSDK ..> StorageBucket : HTTPS Binary Chunk Upload
@enduml
`
  },
  {
    id: 'uml_ooad_patterns',
    type: 'ooad_patterns',
    title: '7. OOAD Design Patterns & Principles Applied',
    description: 'Formal mapping of Gang of Four (GoF) design patterns and SOLID principles embedded within the Smart Hostel codebase architecture.',
    actorsOrEntities: ['Factory Pattern', 'Observer Pattern', 'Strategy Pattern', 'Singleton Pattern', 'Facade Pattern', 'SOLID Principles'],
    keyPrinciples: [
      'Single Responsibility: Each domain service manages distinct business boundaries',
      'Factory Pattern: UserFactory & GatePassFactory for standardized instantiation',
      'Observer Pattern: Firestore real-time onSnapshot and in-app Notification dispatchers',
      'Strategy Pattern: Dynamic Fee Calculation (Subsidies, Green Discounts, Regular)',
      'Singleton Pattern: Centralized Firebase App and Database connection pooling',
      'Facade Pattern: Unified db.ts service masking complex Firestore query operations'
    ],
    diagramCodeText: `
+---------------------------------------------------------------------------------------------------+
|                            OOAD PATTERNS & ARCHITECTURAL HIGHLIGHTS                              |
+---------------------------------------------------------------------------------------------------+
| 1. FACTORY METHOD PATTERN                                                                         |
|    - GatePassFactory creates polymorphic passes (DayPass, NightPass, WeekendLeave, EmergencyPass) |
|    - UserFactory instantiates typed roles (Student, Warden, Admin, Security, Maintenance, Mess)   |
|                                                                                                   |
| 2. OBSERVER PATTERN                                                                               |
|    - Firestore onSnapshot listeners notify React UI components on collection mutations           |
|    - Notification Dispatcher publishes urgent alerts to specific role subscribers                 |
|                                                                                                   |
| 3. STRATEGY PATTERN (Fee & Green Points Calculation)                                              |
|    - FeeCalculationStrategy computes deductions for Accessibility grants vs Green Leader rebates  |
|    - SustainabilityRatingStrategy scores energy, water and composting performance                 |
|                                                                                                   |
| 4. SINGLETON PATTERN                                                                              |
|    - getFirestore(app) and getAuth(app) instances pooled across the application lifecycle          |
|                                                                                                   |
| 5. FACADE PATTERN                                                                                 |
|    - Database service layer (db.ts) abstracts NoSQL document references and transactions          |
+---------------------------------------------------------------------------------------------------+
`
  }
];
