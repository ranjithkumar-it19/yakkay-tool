
import React from 'react';
import { theme } from '../../theme';

interface Props {
  onSwitch: () => void;
}

const RegisterForm: React.FC<Props> = ({ onSwitch }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Account created! Please login.');
    onSwitch();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Full Name</label>
        <input 
          type="text" 
          className="block w-full px-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-green-500/10 focus:bg-white outline-none transition-all font-medium text-slate-800" 
          placeholder="John Doe"
          required
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Email Address</label>
        <input 
          type="email" 
          className="block w-full px-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-green-500/10 focus:bg-white outline-none transition-all font-medium text-slate-800" 
          placeholder="john@example.com"
          required
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Password</label>
        <input 
          type="password" 
          className="block w-full px-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-green-500/10 focus:bg-white outline-none transition-all font-medium text-slate-800" 
          placeholder="••••••••"
          required
        />
      </div>
      <button 
        type="submit" 
        className={theme.buttons.secondary + " w-full py-4 text-base"}
      >
        Create Account
      </button>
      <div className="mt-8 text-center">
        <p className="text-sm text-slate-400 font-medium">
          Already a member?{' '}
          <button 
            type="button"
            onClick={onSwitch}
            className="font-bold text-blue-600 hover:text-blue-700"
          >
            Login here
          </button>
        </p>
      </div>
    </form>
  );
};

export default RegisterForm;
