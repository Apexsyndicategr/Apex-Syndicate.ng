import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  Loader2,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import { APEX_LOGO_URL } from '../lib/brand';
import { useAuth } from '../context/AuthContext';

export type AuthMode = 'login' | 'signup';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthMode;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  onClose,
}) => {
  const { user, profile, isConfigured, signInWithEmail, signUpWithEmail, signInWithGoogle, signOut } =
    useAuth();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError(null);
      setSuccess(null);
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!email.trim() || !password) {
      setError('Please enter your email address and password.');
      return;
    }

    if (mode === 'signup') {
      if (!displayName.trim()) {
        setError('Please choose a username or display name.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await signInWithEmail(email, password);
        setSuccess('Signed in successfully.');
      } else {
        await signUpWithEmail(displayName, email, password);
        setSuccess('Account created successfully.');
      }
      setPassword('');
      setConfirmPassword('');
      window.setTimeout(() => onClose(), 650);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setSuccess(null);
    setGoogleSubmitting(true);
    try {
      await signInWithGoogle();
      setSuccess('Signed in with Google.');
      window.setTimeout(() => onClose(), 650);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setGoogleSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setSuccess(null);
    setError(null);
    onClose();
  };

  if (typeof document === 'undefined') return null;

  const inputClass =
    'w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#09090b] border border-white/[0.1] focus:border-[#FF5500] text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors [&:-webkit-autofill]:shadow-[0_0_0_1000px_#09090b_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]';

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl bg-[#0e0e12] border border-white/[0.12] shadow-[0_24px_80px_rgba(0,0,0,0.75)] my-auto [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.16)_transparent]"
          >
            {/* Top accent bar */}
            <div className="sticky top-0 z-20 h-[2px] w-full bg-gradient-to-r from-transparent via-[#FF5500] to-transparent" />

            {/* Ambient header glow */}
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-44 rounded-full pointer-events-none opacity-45"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255, 85, 0, 0.28) 0%, transparent 72%)',
              }}
            />

            <div className="relative p-5 space-y-3.5">
              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Account Modal"
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Logo */}
              <div className="flex items-center justify-center pt-1">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-12 h-12 rounded-xl overflow-hidden border border-[#FF5500]/45 bg-black shadow-[0_0_28px_rgba(255,85,0,0.28)]"
                >
                  <img
                    src={APEX_LOGO_URL}
                    alt="Apex Syndicate"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>

              {user ? (
                /* Signed-In Account Summary */
                <div className="space-y-5 text-center py-2">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold text-white tracking-tight">
                      {profile?.displayName || user.displayName || 'Apex Member'}
                    </h2>
                    <p className="text-xs font-mono text-zinc-400">{user.email}</p>
                  </div>

                  <div className="rounded-xl bg-[#09090b] border border-white/[0.08] p-4 flex items-center justify-center gap-2 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-[#FF5500]" />
                    <span>Signed in to Apex Syndicate</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-[#FF5500]" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <>
                  {/* Heading */}
                  <div className="text-center space-y-1">
                    <h2 className="text-2xl font-bold text-white tracking-tight">
                      {mode === 'login' ? 'Sign In' : 'Create Account'}
                    </h2>
                    <p className="text-xs text-zinc-400">
                      Access your <strong className="text-white">Apex Syndicate</strong> account
                    </p>
                  </div>

                  {/* Animated Mode Toggle */}
                  <div className="relative grid grid-cols-2 p-1 rounded-xl bg-[#09090b] border border-white/[0.08]">
                    {(['login', 'signup'] as AuthMode[]).map((tab) => {
                      const isActive = mode === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => {
                            setMode(tab);
                            setError(null);
                            setSuccess(null);
                          }}
                          className={`relative z-10 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                            isActive ? 'text-black' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="auth-mode-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-lg bg-[#FF5500] -z-10"
                            />
                          )}
                          {tab === 'login' ? 'Sign In' : 'Create Account'}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Messages */}
                  <AnimatePresence mode="wait">
                    {error && (
                      <motion.div
                        key="auth-error"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="rounded-xl bg-red-950/40 border border-red-500/40 px-3.5 py-2.5 flex items-start gap-2 text-xs text-red-200 leading-relaxed"
                      >
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{error}</span>
                      </motion.div>
                    )}
                    {success && (
                      <motion.div
                        key="auth-success"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="rounded-xl bg-emerald-950/40 border border-emerald-500/40 px-3.5 py-2.5 flex items-start gap-2 text-xs text-emerald-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{success}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Auth Form */}
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <AnimatePresence initial={false}>
                      {mode === 'signup' && (
                        <motion.div
                          key="name-field"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <label className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                            Username / Display Name
                          </label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                            <input
                              type="text"
                              value={displayName}
                              onChange={(e) => setDisplayName(e.target.value)}
                              placeholder="e.g. Chiemeka"
                              className={inputClass}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div>
                      <label className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          autoComplete="email"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                          className={`${inputClass} pr-10`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {mode === 'signup' && (
                        <motion.div
                          key="confirm-field"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <label className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                            Confirm Password
                          </label>
                          <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                            <input
                              type={showPassword ? 'text' : 'password'}
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                              placeholder="••••••••"
                              autoComplete="new-password"
                              className={inputClass}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      disabled={submitting || googleSubmitting}
                      className="w-full py-3 rounded-xl bg-[#FF5500] hover:bg-[#FF6E26] disabled:opacity-60 text-black font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer mt-1"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>
                  </form>

                  {/* Divider */}
                  <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    <span className="flex-1 h-px bg-white/[0.08]" />
                    <span>Or continue with</span>
                    <span className="flex-1 h-px bg-white/[0.08]" />
                  </div>

                  {/* Google Sign-In */}
                  <button
                    type="button"
                    disabled={submitting || googleSubmitting}
                    onClick={handleGoogleSignIn}
                    className="w-full py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] disabled:opacity-60 border border-white/[0.12] text-sm font-medium text-white flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                  >
                    {googleSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          />
                          <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                        </svg>
                        <span>Continue with Google</span>
                      </>
                    )}
                  </button>

                  {!isConfigured && (
                    <p className="text-[11px] text-center text-zinc-500 leading-relaxed">
                      Firebase setup pending — connect your Firebase web config to activate live login.
                    </p>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
