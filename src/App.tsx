import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { NotificationDrawer } from './components/common/NotificationDrawer';
import { QrCodeModal } from './components/common/QrCodeModal';
import { AuthModal } from './components/auth/AuthModal';

import { Dashboard } from './components/dashboard/Dashboard';
import { RoomAllocationView } from './components/rooms/RoomAllocationView';
import { AttendanceGateView } from './components/attendance/AttendanceGateView';
import { ComplaintsView } from './components/complaints/ComplaintsView';
import { VisitorManagementView } from './components/visitors/VisitorManagementView';
import { FeeManagementView } from './components/fees/FeeManagementView';
import { MessManagementView } from './components/mess/MessManagementView';
import { AccessibilityView } from './components/accessibility/AccessibilityView';
import { SustainabilityView } from './components/sustainability/SustainabilityView';
import { ReportsView } from './components/reports/ReportsView';

import {
  subscribeToCollection,
  subscribeToUsers,
  seedInitialDatabase
} from './services/db';

import {
  HostelBlock,
  Room,
  RoomAllocation,
  GatePass,
  AttendanceRecord,
  Complaint,
  VisitorPass,
  FeeInvoice,
  MessDayMenu,
  MessRebate,
  MessFeedback,
  NotificationItem,
  AccessibilityRequest,
  SustainabilityMetric,
  WingEcoScore,
  UserProfile
} from './types';

import {
  SEED_BLOCKS,
  SEED_ROOMS,
  SEED_ALLOCATIONS,
  SEED_GATE_PASSES,
  SEED_ATTENDANCE,
  SEED_COMPLAINTS,
  SEED_VISITORS,
  SEED_FEES,
  SEED_MESS_MENUS,
  SEED_REBATES,
  SEED_FEEDBACKS,
  SEED_NOTIFICATIONS,
  SEED_ACCESSIBILITY_REQUESTS,
  SEED_SUSTAINABILITY,
  SEED_ECO_SCORES,
  SEED_USERS
} from './data/seedData';

const MainApp: React.FC = () => {
  const { currentUser, switchDemoRole } = useAuth();

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [notificationOpen, setNotificationOpen] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);

  // QR Modal
  const [activeQrPass, setActiveQrPass] = useState<GatePass | null>(null);

  // Firestore Real-Time Data States (initialized with rich seed data for offline/instant load)
  const [blocks, setBlocks] = useState<HostelBlock[]>(SEED_BLOCKS);
  const [rooms, setRooms] = useState<Room[]>(SEED_ROOMS);
  const [allocations, setAllocations] = useState<RoomAllocation[]>(SEED_ALLOCATIONS);
  const [gatePasses, setGatePasses] = useState<GatePass[]>(SEED_GATE_PASSES);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(SEED_ATTENDANCE);
  const [complaints, setComplaints] = useState<Complaint[]>(SEED_COMPLAINTS);
  const [visitors, setVisitors] = useState<VisitorPass[]>(SEED_VISITORS);
  const [fees, setFees] = useState<FeeInvoice[]>(SEED_FEES);
  const [menus, setMenus] = useState<MessDayMenu[]>(SEED_MESS_MENUS);
  const [rebates, setRebates] = useState<MessRebate[]>(SEED_REBATES);
  const [feedbacks, setFeedbacks] = useState<MessFeedback[]>(SEED_FEEDBACKS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(SEED_NOTIFICATIONS);
  const [accessibilityRequests, setAccessibilityRequests] = useState<AccessibilityRequest[]>(SEED_ACCESSIBILITY_REQUESTS);
  const [sustainabilityMetrics, setSustainabilityMetrics] = useState<SustainabilityMetric[]>(SEED_SUSTAINABILITY);
  const [ecoScores, setEcoScores] = useState<WingEcoScore[]>(SEED_ECO_SCORES);
  const [users, setUsers] = useState<UserProfile[]>(SEED_USERS);

  // Real-time Firestore subscriptions
  useEffect(() => {
    const unsubBlocks = subscribeToCollection<HostelBlock>('blocks', (data) => {
      if (data.length > 0) setBlocks(data);
    });
    const unsubRooms = subscribeToCollection<Room>('rooms', (data) => {
      if (data.length > 0) setRooms(data);
    });
    const unsubAllocations = subscribeToCollection<RoomAllocation>('allocations', (data) => {
      if (data.length > 0) setAllocations(data);
    });
    const unsubGatePasses = subscribeToCollection<GatePass>('gatePasses', (data) => {
      if (data.length > 0) setGatePasses(data);
    });
    const unsubAttendance = subscribeToCollection<AttendanceRecord>('attendance', (data) => {
      if (data.length > 0) setAttendance(data);
    });
    const unsubComplaints = subscribeToCollection<Complaint>('complaints', (data) => {
      if (data.length > 0) setComplaints(data);
    });
    const unsubVisitors = subscribeToCollection<VisitorPass>('visitors', (data) => {
      if (data.length > 0) setVisitors(data);
    });
    const unsubFees = subscribeToCollection<FeeInvoice>('fees', (data) => {
      if (data.length > 0) setFees(data);
    });
    const unsubMenus = subscribeToCollection<MessDayMenu>('messMenus', (data) => {
      if (data.length > 0) setMenus(data);
    });
    const unsubRebates = subscribeToCollection<MessRebate>('messRebates', (data) => {
      if (data.length > 0) setRebates(data);
    });
    const unsubFeedbacks = subscribeToCollection<MessFeedback>('messFeedback', (data) => {
      if (data.length > 0) setFeedbacks(data);
    });
    const unsubNotifs = subscribeToCollection<NotificationItem>('notifications', (data) => {
      if (data.length > 0) setNotifications(data);
    });
    const unsubAccess = subscribeToCollection<AccessibilityRequest>('accessibilityRequests', (data) => {
      if (data.length > 0) setAccessibilityRequests(data);
    });
    const unsubSust = subscribeToCollection<SustainabilityMetric>('sustainabilityMetrics', (data) => {
      if (data.length > 0) setSustainabilityMetrics(data);
    });
    const unsubEco = subscribeToCollection<WingEcoScore>('wingEcoScores', (data) => {
      if (data.length > 0) setEcoScores(data);
    });
    const unsubUsers = subscribeToUsers((data) => {
      if (data.length > 0) setUsers(data);
    });

    return () => {
      unsubBlocks();
      unsubRooms();
      unsubAllocations();
      unsubGatePasses();
      unsubAttendance();
      unsubComplaints();
      unsubVisitors();
      unsubFees();
      unsubMenus();
      unsubRebates();
      unsubFeedbacks();
      unsubNotifs();
      unsubAccess();
      unsubSust();
      unsubEco();
      unsubUsers();
    };
  }, []);

  const handleOpenQr = (pass: GatePass) => {
    setActiveQrPass(pass);
  };

  const handleQuickGatePassAction = () => {
    setActiveTab('attendance');
  };

  if (!currentUser) {
    return (
      <LoginPage
        onGuestAccess={() => {
          switchDemoRole('student');
          setActiveTab('dashboard');
        }}
        onRoleRedirect={(targetTab) => {
          setActiveTab(targetTab);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenNotifications={() => setNotificationOpen(true)}
        unreadNotificationCount={notifications.filter(n => !n.isRead).length}
        onOpenAuthModal={() => setAuthModalOpen(true)}
      />

      {/* Main Layout Body */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
        {/* Responsive Desktop / Collapsible Mobile Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          mobileOpen={mobileMenuOpen}
          setMobileOpen={setMobileMenuOpen}
          unreadCount={notifications.filter(n => !n.isRead).length}
        />

        {/* Dynamic Content View Area */}
        <main className="flex-1 min-w-0">
          {activeTab === 'dashboard' && (
            <Dashboard
              blocks={blocks}
              rooms={rooms}
              allocations={allocations}
              gatePasses={gatePasses}
              complaints={complaints}
              fees={fees}
              notifications={notifications}
              sustainability={sustainabilityMetrics}
              sustainabilityMetrics={sustainabilityMetrics}
              ecoScores={ecoScores}
              accessibilityRequests={accessibilityRequests}
              users={users}
              setActiveTab={setActiveTab}
              onNavigate={setActiveTab}
              onSelectPassForQr={handleOpenQr}
              onOpenQr={handleOpenQr}
              onQuickGatePass={handleQuickGatePassAction}
            />
          )}

          {activeTab === 'rooms' && (
            <RoomAllocationView
              blocks={blocks}
              rooms={rooms}
              allocations={allocations}
              users={users}
            />
          )}

          {activeTab === 'attendance' && (
            <AttendanceGateView
              gatePasses={gatePasses}
              attendance={attendance}
              users={users}
              onOpenQrModal={handleOpenQr}
            />
          )}

          {activeTab === 'complaints' && (
            <ComplaintsView
              complaints={complaints}
              users={users}
            />
          )}

          {activeTab === 'visitors' && (
            <VisitorManagementView
              visitors={visitors}
            />
          )}

          {activeTab === 'fees' && (
            <FeeManagementView
              fees={fees}
            />
          )}

          {activeTab === 'mess' && (
            <MessManagementView
              menus={menus}
              rebates={rebates}
              feedbacks={feedbacks}
            />
          )}

          {activeTab === 'accessibility' && (
            <AccessibilityView
              requests={accessibilityRequests}
              users={users}
            />
          )}

          {activeTab === 'sustainability' && (
            <SustainabilityView
              metrics={sustainabilityMetrics}
              ecoScores={ecoScores}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsView
              blocks={blocks}
              rooms={rooms}
              allocations={allocations}
              gatePasses={gatePasses}
              attendance={attendance}
              complaints={complaints}
              fees={fees}
              metrics={sustainabilityMetrics}
              ecoScores={ecoScores}
            />
          )}
        </main>
      </div>

      {/* Slide-over Notification Center */}
      <NotificationDrawer
        isOpen={notificationOpen}
        onClose={() => setNotificationOpen(false)}
        notifications={notifications}
      />

      {/* QR Code Pass Modal */}
      {activeQrPass && (
        <QrCodeModal
          pass={activeQrPass}
          onClose={() => setActiveQrPass(null)}
        />
      )}

      {/* Authentication & Profile Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
