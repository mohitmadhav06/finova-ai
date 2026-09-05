import React, { useState } from 'react';
import { Sparkles, ArrowRight, Lock, Mail, Building, Briefcase, Zap } from 'lucide-react';
import { Modal } from '../shared/Modal';
import { Button, Card, Badge } from '../shared/Card';
import { useAuth } from '../../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialMode?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialMode = 'login',
}) => {
  const { login, signup, loginDemo } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState<any>('SaaS / B2B Software');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        if (!email) {
          setError('Please enter your email.');
          setLoading(false);
          return;
        }
        await login(email, password);
        onSuccess();
        onClose();
      } else {
        if (!email || !name || !businessName) {
          setError('Please fill in all required fields.');
          setLoading(false);
          return;
        }
        await signup(
          { name, email },
          { name: businessName, industry }
        );
        onSuccess();
        onClose();
      }
    } catch {
      setError('Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoPreset = (type: 'saas' | 'd2c' | 'agency') => {
    loginDemo(type);
    onSuccess();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'login' ? 'Sign in to FINOVA AI' : 'Create your FINOVA AI Account'}
      description={
        mode === 'login'
          ? 'Enter your credentials or launch an instant demo account'
          : 'Setup your business profile and connect your Razorpay gateway'
      }
      maxWidth="md"
    >
      {/* 1-Click Demo Bar */}
      <div className="mb-5 p-3 rounded-xl bg-brand-950/40 border border-brand-500/20">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-brand-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-brand-400" />
            1-Click Instant Demo Profiles
          </span>
          <Badge variant="brand" size="sm">No Password</Badge>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleDemoPreset('saas')}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700/60 transition-colors text-center"
          >
            ⚡ SaaS
          </button>
          <button
            type="button"
            onClick={() => handleDemoPreset('d2c')}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700/60 transition-colors text-center"
          >
            🛍️ D2C E-Com
          </button>
          <button
            type="button"
            onClick={() => handleDemoPreset('agency')}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700/60 transition-colors text-center"
          >
            🚀 Agency
          </button>
        </div>
      </div>

      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-slate-800"></div>
        <span className="flex-shrink mx-3 text-[11px] text-slate-500 uppercase tracking-wider">Or continue with email</span>
        <div className="flex-grow border-t border-slate-800"></div>
      </div>

      {error && (
        <div className="my-3 p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5 mt-2">
        {mode === 'register' && (
          <>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Your Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Vikram Malhotra"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Business Name</label>
              <input
                type="text"
                value={businessName}
                onChange={e => setBusinessName(e.target.value)}
                placeholder="e.g. NexusFlow Technologies Pvt Ltd"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Industry</label>
              <select
                value={industry}
                onChange={e => setIndustry(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
              >
                <option value="SaaS / B2B Software">SaaS / B2B Software</option>
                <option value="E-commerce & D2C">E-commerce & D2C</option>
                <option value="Agency / Services">Agency / Services</option>
                <option value="EdTech / Media">EdTech / Media</option>
                <option value="Fintech">Fintech</option>
              </select>
            </div>
          </>
        )}

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Work Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="founder@yourcompany.com"
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
            required
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-medium text-slate-300">Password</label>
            {mode === 'login' && (
              <span className="text-[11px] text-brand-400 hover:underline cursor-pointer">
                Forgot password?
              </span>
            )}
          </div>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-brand-500"
          />
        </div>

        <Button type="submit" loading={loading} className="w-full mt-4">
          {mode === 'login' ? 'Sign In to Dashboard' : 'Complete Setup & Connect Razorpay'}
        </Button>
      </form>

      <div className="mt-4 pt-3 border-t border-slate-800 text-center text-xs text-slate-400">
        {mode === 'login' ? (
          <p>
            Don't have an account?{' '}
            <button
              onClick={() => setMode('register')}
              className="text-brand-400 font-semibold hover:underline"
            >
              Sign up free
            </button>
          </p>
        ) : (
          <p>
            Already have an account?{' '}
            <button
              onClick={() => setMode('login')}
              className="text-brand-400 font-semibold hover:underline"
            >
              Sign in
            </button>
          </p>
        )}
      </div>
    </Modal>
  );
};
