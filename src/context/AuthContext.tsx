import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  auth,
  db,
  isFirebaseConfigured,
} from '../lib/firebase';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isConfigured: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (displayName: string, email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const NOT_CONFIGURED_MSG =
  'Firebase is not connected yet. Add your Firebase web config to activate live sign-in and sign-up.';

function formatFirebaseAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in window was closed before finishing.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled in Firebase Console yet.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection and try again.';
    default:
      return err instanceof Error ? err.message : 'Authentication failed. Please try again.';
  }
}

async function syncUserProfile(firebaseUser: User, explicitName?: string): Promise<UserProfile> {
  const baseProfile: UserProfile = {
    uid: firebaseUser.uid,
    displayName: (explicitName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Member').slice(0, 80),
    email: (firebaseUser.email || '').slice(0, 160),
    photoURL: (firebaseUser.photoURL || '').slice(0, 500),
  };

  if (!db) return baseProfile;

  const userDocPath = `users/${firebaseUser.uid}`;
  const userRef = doc(db, 'users', firebaseUser.uid);

  try {
    const snap = await getDoc(userRef);
    if (!snap.exists()) {
      await setDoc(userRef, {
        ...baseProfile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(
        userRef,
        {
          displayName: baseProfile.displayName,
          email: baseProfile.email,
          photoURL: baseProfile.photoURL,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
    return baseProfile;
  } catch (error) {
    // Do not block Firebase Auth sign-in if Firestore isn't enabled/reachable yet.
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`Firestore profile sync skipped (${userDocPath}):`, message);
    return baseProfile;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(!isFirebaseConfigured);

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser && db) {
        try {
          const userRef = doc(db, 'users', nextUser.uid);
          const snap = await getDoc(userRef);
          if (snap.exists()) {
            setProfile(snap.data() as UserProfile);
          } else {
            setProfile({
              uid: nextUser.uid,
              displayName: nextUser.displayName || nextUser.email?.split('@')[0] || 'Member',
              email: nextUser.email || '',
              photoURL: nextUser.photoURL || '',
            });
          }
        } catch (err) {
          console.warn('Could not read user profile:', err);
        }
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    if (!auth) throw new Error(NOT_CONFIGURED_MSG);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      const nextProfile = await syncUserProfile(cred.user);
      setProfile(nextProfile);
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err));
    }
  }, []);

  const signUpWithEmail = useCallback(
    async (displayName: string, email: string, password: string) => {
      if (!auth) throw new Error(NOT_CONFIGURED_MSG);
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        const cleanName = displayName.trim().slice(0, 80);
        if (cleanName) {
          await updateProfile(cred.user, { displayName: cleanName });
        }
        const nextProfile = await syncUserProfile(cred.user, cleanName);
        setProfile(nextProfile);
      } catch (err) {
        throw new Error(formatFirebaseAuthError(err));
      }
    },
    []
  );

  const signInWithGoogle = useCallback(async () => {
    if (!auth) throw new Error(NOT_CONFIGURED_MSG);
    try {
      const provider = new GoogleAuthProvider();
      const cred = await signInWithPopup(auth, provider);
      const nextProfile = await syncUserProfile(cred.user);
      setProfile(nextProfile);
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err));
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!auth) return;
    await firebaseSignOut(auth);
    setUser(null);
    setProfile(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        isConfigured: isFirebaseConfigured,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
