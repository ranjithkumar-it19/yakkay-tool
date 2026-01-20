
import React from 'react';
import { theme } from '../../theme';

interface Props {
  onSwitch: () => void;
}

const ForgotPasswordForm: React.FC<Props> = ({ onSwitch }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Reset link sent to your email.');
    onSwitch();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-4">
        <h2 className="text-xl font-black text-slate-800 tracking-tight">Recover Access</h2>
        <p className="text-sm text-slate-400 font-medium mt-1">We'll send you a secure link to your inbox.</p>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Registered Email</label>
        <input 
          type="email" 
          className="block w-full px-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none transition-all font-medium text-slate-800" 
          placeholder="john@example.com"
          required
        />
      </div>
      <button 
        type="submit" 
        className={theme.buttons.primary + " w-full py-4 text-base"}
      >
        Send Recovery Link
      </button>
      <div className="mt-8 text-center">
        <button 
          type="button"
          onClick={onSwitch}
          className="text-xs font-black text-slate-400 hover:text-slate-800 uppercase tracking-widest flex items-center justify-center mx-auto"
        >
          <i className="fas fa-arrow-left mr-2"></i> Back to Login
        </button>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
