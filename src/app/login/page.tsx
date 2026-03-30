'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Lock, Mail, ArrowRight, Activity, Zap } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@samarthdev.com');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
    try {
      if (isSignUp) {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        // Create user document in Firestore as requested
        const { getFirestore, doc, setDoc } = await import('firebase/firestore');
        const db = getFirestore();
        await setDoc(doc(db, 'users', userCred.user.uid), {
          email: userCred.user.email,
          createdAt: new Date().toISOString()
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      // Explicitly push and DO NOT turn off isLoading so the button shows "Authenticating..." until next route unmounts this component.
      router.push('/');
    } catch (err: any) {
      if (err.code === 'auth/wrong-password') setErrorMsg('Incorrect password. Please try again.');
      else if (err.code === 'auth/user-not-found') setErrorMsg('No account found with this email.');
      else if (err.code === 'auth/email-already-in-use') setErrorMsg('This email is already registered.');
      else if (err.code === 'auth/weak-password') setErrorMsg('Password should be at least 6 characters.');
      else setErrorMsg(err.message || 'Authentication failed');
      
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    setErrorMsg('');
    try {
      const provider = new GoogleAuthProvider();
      const userCred = await signInWithPopup(auth, provider);
      
      // Save user in Firestore conditionally
      const { getFirestore, doc, getDoc, setDoc } = await import('firebase/firestore');
      const db = getFirestore();
      const userRef = doc(db, 'users', userCred.user.uid);
      const userSnap = await getDoc(userRef);
      
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          email: userCred.user.email,
          name: userCred.user.displayName,
          provider: 'google',
          createdAt: new Date().toISOString()
        });
      }
      
      router.push('/');
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user') {
        setErrorMsg('Google sign-in popup was closed before completing.');
      } else {
        setErrorMsg(err.message || 'Google authentication failed');
      }
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#080b14] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-500/20 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      <div className="w-full max-w-md relative z-10 animate-slide-up">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_30px_rgba(0,212,255,0.3)] mb-4 stat-glow animate-float">
            <Shield className="w-8 h-8 text-white relative z-10" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">Agentic Armor</h1>
          <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            AI-Powered Construction OS
          </p>
        </div>

        {/* Login Card */}
        <div className="glass rounded-2xl p-8 border border-white/[0.08] shadow-2xl relative overflow-hidden">
          {/* Top glow line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />

          <h2 className="text-xl font-semibold text-gray-100 mb-6">{isSignUp ? 'Create Account' : 'Secure Access'}</h2>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-5">
            <div>
              <label className="text-xs text-gray-400 font-medium mb-1.5 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.05] transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-400 font-medium mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.05] transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-gray-300 transition-colors">
                <input type="checkbox" className="rounded bg-white/[0.05] border-white/[0.1] text-cyan-500 focus:ring-cyan-500/20 focus:ring-offset-0" defaultChecked />
                Remember device
              </label>
              <button 
                type="button" 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                {isSignUp ? 'Already have an account?' : 'Create account?'}
              </button>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold py-3 transition-all disabled:opacity-70"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <div className="relative flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <Zap className="w-4 h-4 animate-pulse" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    {isSignUp ? 'Sign Up' : 'Login to Command Center'}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </form>

          {/* Divider */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <div className="h-px flex-1 bg-white/[0.06]"></div>
            <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Or continue with</span>
            <div className="h-px flex-1 bg-white/[0.06]"></div>
          </div>

          {/* Google Button */}
          <button 
            onClick={handleGoogleLogin} 
            disabled={isGoogleLoading || isLoading}
            className="mt-5 w-full flex items-center justify-center gap-3 bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.15] rounded-xl py-3 text-sm text-gray-200 font-medium hover:bg-white/[0.06] transition-all disabled:opacity-50"
          >
            {isGoogleLoading ? (
              <Zap className="w-4 h-4 animate-pulse text-cyan-400" />
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#ffffff" opacity="0.8" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#ffffff" opacity="0.6" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#ffffff" opacity="0.4" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            )}
            {isGoogleLoading ? 'Connecting...' : 'Google'}
          </button>

          {/* Demo Note */}
          <div className="mt-8 pt-6 border-t border-white/[0.06] text-center">
            <p className="text-[11px] text-gray-500 mb-2">Developed for Samarth Developers</p>
            <div className="flex items-center justify-center gap-4 text-[10px] text-gray-600">
              <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> End-to-end encrypted</span>
              <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> AI Protected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
