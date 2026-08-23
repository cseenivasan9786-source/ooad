import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Leaf,
  Lock,
  Mail,
  User,
  Shield,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  Building2,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface LoginPageProps {
  onRoleRedirect?: (tab: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onRoleRedirect }) => {
  const { login, register, resetPassword } = useAuth();

  const [tabMode, setTabMode] = useState<'login' | 'register'>('login');
  
  // Login Form States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Student Registration Form States
  const [name, setName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [rollNo, setRollNo] = useState('');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [phone, setPhone] = useState('');
  const [accessibilityNeeds, setAccessibilityNeeds] = useState('');

  // Status & Feedback
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isPendingApprovalState, setIsPendingApprovalState] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsPendingApprovalState(false);
    setLoading(true);

    try {
      const user = await login(loginEmail.trim(), loginPassword);
      
      // Check if user is a student awaiting warden approval
      if (user?.role === 'student' && user?.approvalStatus === 'pending_warden') {
        setIsPendingApprovalState(true);
        setSuccessMsg('Your student registration was received and is currently under Warden review.');
        return;
      }

      if (user?.approvalStatus === 'rejected') {
        throw new Error(
          `Your student registration was not approved by the Warden. Reason: ${
            user.rejectionReason || 'Institutional criteria unfulfilled. Contact warden office.'
          }`
        );
      }

      setSuccessMsg(`Welcome, ${user?.name}! Redirecting to your workspace...`);

      // Determine redirect destination
      if (onRoleRedirect) {
        if (user?.role === 'warden') onRoleRedirect('rooms');
        else if (user?.role === 'admin') onRoleRedirect('reports');
        else if (user?.role === 'security') onRoleRedirect('attendance');
        else if (user?.role === 'maintenance') onRoleRedirect('complaints');
        else if (user?.role === 'mess') onRoleRedirect('mess');
        else onRoleRedirect('dashboard');
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setErrorMsg(err.message || 'Invalid credentials. Please verify your institutional email and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (!name.trim()) throw new Error('Please enter your full student name.');
      if (!rollNo.trim()) throw new Error('Please provide your Student ID / Roll Number.');
      if (!regEmail.trim()) throw new Error('Please enter your institutional email.');
      if (regPassword.length < 6) throw new Error('Password must be at least 6 characters.');

      await register(
        regEmail.trim(),
        regPassword,
        name.trim(),
        'student',
        {
          department: department.trim(),
          rollNo: rollNo.trim(),
          phone: phone.trim() || undefined,
          accessibilityNeeds: accessibilityNeeds.trim() ? [accessibilityNeeds.trim()] : [],
          approvalStatus: 'pending_warden',
          isVerified: false
        }
      );

      setIsPendingApprovalState(true);
      setSuccessMsg('Registration submitted! Your application has been sent to the Hostel Warden for room & identity approval.');
    } catch (err: any) {
      console.error('Register error:', err);
      setErrorMsg(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!loginEmail.trim()) {
      setErrorMsg('Please enter your email in the email field first.');
      return;
    }
    setLoading(true);
    try {
      await resetPassword(loginEmail.trim());
      setSuccessMsg(`Password reset link dispatched to ${loginEmail}. Check your inbox.`);
      setShowForgotPassword(false);
    } catch (err: any) {
      setErrorMsg(err.message || 'Unable to send password reset email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between px-4 py-8 sm:py-12 selection:bg-emerald-500 selection:text-slate-950">
      {/* Background Ambience Pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <div className="relative w-full max-w-xl mx-auto z-10 space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>EcoHostel Cloud Identity & Access Security</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-xl shadow-emerald-900/40">
              <Leaf className="w-7 h-7" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                EcoHostel <span className="text-emerald-400 font-light">Portal</span>
              </h1>
              <p className="text-xs text-slate-400">
                Institutional Access Portal for Students & Hostel Staff
              </p>
            </div>
          </div>
        </div>

        {/* Auth Card Container */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Tab Switcher: Login vs Student Create Account */}
          <div className="flex p-1 bg-slate-950 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => {
                setTabMode('login');
                setErrorMsg(null);
                setSuccessMsg(null);
                setIsPendingApprovalState(false);
              }}
              className={`flex-1 py-3 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 ${
                tabMode === 'login'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <KeyRound className="w-4 h-4" />
              <span>Sign In</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTabMode('register');
                setErrorMsg(null);
                setSuccessMsg(null);
                setIsPendingApprovalState(false);
              }}
              className={`flex-1 py-3 text-xs sm:text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 ${
                tabMode === 'register'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Create Account (Students)</span>
            </button>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div className="p-4 rounded-2xl bg-rose-950/70 border border-rose-800 text-rose-300 text-xs flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-bold text-sm">Authentication Notice</p>
                <p className="mt-1 text-rose-300/90 leading-relaxed">{errorMsg}</p>
              </div>
            </div>
          )}

          {/* Success Banner */}
          {successMsg && (
            <div className="p-4 rounded-2xl bg-emerald-950/70 border border-emerald-800 text-emerald-300 text-xs flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-bold text-sm">Success</p>
                <p className="mt-1 text-emerald-300/90 leading-relaxed">{successMsg}</p>
              </div>
            </div>
          )}

          {/* PENDING WARDEN APPROVAL STATE BANNER */}
          {isPendingApprovalState && (
            <div className="p-5 rounded-2xl bg-amber-950/50 border border-amber-800/80 text-amber-200 text-xs space-y-3">
              <div className="flex items-center gap-2.5 text-amber-300 font-bold text-sm">
                <Clock className="w-5 h-5 animate-pulse text-amber-400" />
                <span>Awaiting Warden Approval</span>
              </div>
              <p className="leading-relaxed text-amber-200/90">
                Your student registration has been submitted and is currently in the <strong>Hostel Warden review queue</strong>. Once the Warden verifies and approves your room allotment, you will be able to log in.
              </p>
              <div className="pt-2 border-t border-amber-800/60 flex items-center justify-between text-[11px] text-amber-300">
                <span>Authorized Reviewer: <strong>Hostel Warden / Rector</strong></span>
                <span className="font-mono bg-amber-900/60 px-2 py-0.5 rounded">STATUS: PENDING</span>
              </div>
            </div>
          )}

          {/* TAB 1: LOGIN FORM (STAFF & STUDENTS) */}
          {tabMode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Institutional Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@campus.edu"
                    className="w-full pl-10 pr-3 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Password *
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(!showForgotPassword)}
                    className="text-xs text-emerald-400 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-emerald-500 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {showForgotPassword && (
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-300">Send reset link to {loginEmail || 'entered email'}?</span>
                  <button
                    type="button"
                    onClick={handlePasswordReset}
                    className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Send Reset Link
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 cursor-pointer"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Authenticating Credentials...
                  </span>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    Sign In to Portal
                  </>
                )}
              </button>
            </form>
          )}

          {/* TAB 2: STUDENT REGISTRATION ONLY (SENDS APPROVAL TO WARDEN) */}
          {tabMode === 'register' && (
            <form onSubmit={handleRegisterStudentSubmit} className="space-y-4">
              <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-800/60 text-sky-200 text-xs flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-sky-400 shrink-0" />
                <span>
                  Student self-registration portal. Newly submitted registrations are forwarded directly to the <strong>Hostel Warden</strong> for room allocation & approval.
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Full Student Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maya Chen"
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Student ID / Roll No *
                  </label>
                  <input
                    type="text"
                    required
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    placeholder="CSE2026-108"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-emerald-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Academic Department *
                  </label>
                  <input
                    type="text"
                    required
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="Computer Science"
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Institutional Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="student@campus.edu"
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Password (min 6 chars) *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type={showRegPassword ? 'text' : 'password'}
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-8 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword(!showRegPassword)}
                      className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300"
                    >
                      {showRegPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 019-2834"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Special Accessibility / Dietary Requirements (Optional)
                </label>
                <input
                  type="text"
                  value={accessibilityNeeds}
                  onChange={(e) => setAccessibilityNeeds(e.target.value)}
                  placeholder="e.g. Ground floor wheelchair access, Braille room signage"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-hidden focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 cursor-pointer"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting Registration to Warden...
                  </span>
                ) : (
                  <>
                    <Shield className="w-4 h-4" />
                    Submit Student Account for Warden Approval
                  </>
                )}
              </button>
            </form>
          )}

          {/* Footer Assistance Switch */}
          <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
            {tabMode === 'login' ? (
              <p>
                New resident student?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setTabMode('register');
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className="text-emerald-400 hover:underline font-semibold"
                >
                  Create student account
                </button>
              </p>
            ) : (
              <p>
                Already registered or staff member?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setTabMode('login');
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className="text-emerald-400 hover:underline font-semibold"
                >
                  Sign in to your account
                </button>
              </p>
            )}
          </div>
        </div>

        {/* Footer Notice */}
        <div className="pt-4 text-center text-xs text-slate-500">
          <p>EcoHostel Cloud &bull; Secure Institutional Authentication & Access Control</p>
        </div>
      </div>
    </div>
  );
};
