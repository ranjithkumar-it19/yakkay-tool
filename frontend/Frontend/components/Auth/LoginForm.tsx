
import React from 'react';
import { theme } from '../../theme';

interface Props {
  onLogin: () => void;
  onSwitch: () => void;
  onForgot: () => void;
}

const LoginForm: React.FC<Props> = ({ onLogin, onSwitch, onForgot }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Email Address</label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
            <i className="fas fa-envelope"></i>
          </span>
          <input 
            type="email" 
            className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none transition-all font-medium text-slate-800" 
            placeholder="name@company.com"
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Password</label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
            <i className="fas fa-lock"></i>
          </span>
          <input 
            type="password" 
            className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none transition-all font-medium text-slate-800" 
            placeholder="••••••••"
            required
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button 
          type="button" 
          onClick={onForgot}
          className="text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wide"
        >
          Forgot password?
        </button>
      </div>
      <button 
        type="submit" 
        className={theme.buttons.primary + " w-full py-4 text-base"}
      >
        Sign in to Suite
      </button>
      <div className="mt-8 text-center">
        <p className="text-sm text-slate-400 font-medium">
          New here?{' '}
          <button 
            type="button"
            onClick={onSwitch}
            className="font-bold text-green-600 hover:text-green-700"
          >
            Create an account
          </button>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
