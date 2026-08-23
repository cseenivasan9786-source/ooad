import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { UserProfile, UserRole } from '../types';
import { SEED_USERS } from '../data/seedData';
import { initializeDatabaseSeed, saveLocalRegisteredUser, getLocalRegisteredUsers } from '../services/db';

interface AuthContextType {
  currentUser: UserProfile | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<UserProfile | null>;
  register: (email: string, pass: string, name: string, role: UserRole, extra?: Partial<UserProfile>) => Promise<UserProfile>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  switchDemoRole: (role: UserRole) => void;
  updateCurrentUserProfile: (updates: Partial<UserProfile>) => Promise<void>;
  activeRole: UserRole;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Start with null to require login
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Initialize DB Seed in background
    initializeDatabaseSeed();

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            setCurrentUser(userDoc.data() as UserProfile);
          } else {
            // Find in seed users if matching email
            const matchedSeed = SEED_USERS.find(u => u.email.toLowerCase() === user.email?.toLowerCase());
            if (matchedSeed) {
              setCurrentUser({ ...matchedSeed, id: user.uid });
            } else {
              setCurrentUser({
                id: user.uid,
                email: user.email || '',
                name: user.displayName || user.email?.split('@')[0] || 'Campus User',
                role: 'student',
                createdAt: new Date().toISOString(),
                isVerified: true
              });
            }
          }
        } catch (err) {
          console.warn('Auth sync error, using current demo state:', err);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string): Promise<UserProfile | null> => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      const userDoc = await getDoc(doc(db, 'users', cred.user.uid));
      if (userDoc.exists()) {
        const profile = userDoc.data() as UserProfile;
        // If student is pending approval, don't set as full logged-in user yet
        if (profile.role === 'student' && profile.approvalStatus === 'pending_warden') {
          return profile;
        }
        if (profile.approvalStatus === 'rejected') {
          return profile;
        }
        setCurrentUser(profile);
        return profile;
      }
    } catch (err: any) {
      // If demo mode or test user, match from local registered users or seed users
      const localUsers = getLocalRegisteredUsers();
      const matched = localUsers.find(u => u.email.toLowerCase() === email.toLowerCase()) ||
                      SEED_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (matched) {
        if (matched.role === 'student' && matched.approvalStatus === 'pending_warden') {
          return matched;
        }
        if (matched.approvalStatus === 'rejected') {
          return matched;
        }
        setCurrentUser(matched);
        return matched;
      }
      throw new Error(err.message || 'Failed to authenticate');
    }
    return null;
  };

  const register = async (
    email: string,
    pass: string,
    name: string,
    role: UserRole,
    extra?: Partial<UserProfile>
  ): Promise<UserProfile> => {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      const newProfile: UserProfile = {
        id: cred.user.uid,
        email,
        name,
        role,
        createdAt: new Date().toISOString(),
        isVerified: extra?.approvalStatus === 'pending_warden' ? false : true,
        approvalStatus: extra?.approvalStatus || 'approved',
        ...extra
      };
      await setDoc(doc(db, 'users', cred.user.uid), newProfile);
      saveLocalRegisteredUser(newProfile);
      if (newProfile.approvalStatus !== 'pending_warden') {
        setCurrentUser(newProfile);
      }
      return newProfile;
    } catch (err: any) {
      // Fallback for offline or local preview
      const localId = `usr_${role}_${Date.now()}`;
      const newProfile: UserProfile = {
        id: localId,
        email,
        name,
        role,
        createdAt: new Date().toISOString(),
        isVerified: extra?.approvalStatus === 'pending_warden' ? false : true,
        approvalStatus: extra?.approvalStatus || 'approved',
        ...extra
      };
      try {
        await setDoc(doc(db, 'users', localId), newProfile);
      } catch (dbErr) {
        console.warn('Set doc fallback:', dbErr);
      }
      saveLocalRegisteredUser(newProfile);
      if (newProfile.approvalStatus !== 'pending_warden') {
        setCurrentUser(newProfile);
      }
      return newProfile;
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (e) {
      console.warn('Sign out:', e);
    }
    setCurrentUser(null);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const switchDemoRole = (role: UserRole) => {
    const target = SEED_USERS.find(u => u.role === role);
    if (target) {
      setCurrentUser(target);
    }
  };

  const updateCurrentUserProfile = async (updates: Partial<UserProfile>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    try {
      await setDoc(doc(db, 'users', currentUser.id), updated, { merge: true });
    } catch (e) {
      console.warn('Profile update Firestore error:', e);
    }
  };

  const activeRole: UserRole = currentUser?.role || 'student';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        firebaseUser,
        loading,
        login,
        register,
        logout,
        resetPassword,
        switchDemoRole,
        updateCurrentUserProfile,
        activeRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
