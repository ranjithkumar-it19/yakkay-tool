
import React, { useState } from 'react';
import { AuthPage } from './types';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import ForgotPasswordForm from './components/Auth/ForgotPasswordForm';
import Dashboard from './components/Dashboard/Dashboard';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authPage, setAuthPage] = useState<AuthPage>('login');

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        {/* Subtle decorative elements for a rich look */}
        <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-blue-500"></div>
        
        <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden transition-all duration-300 border border-slate-100">
          <div className="p-10">
            <div className="text-center mb-10">
              <h1 className="text-4xl font-extrabold tracking-tight">
                <span className="text-green-600">YAKKAY</span> <span className="text-blue-600">AI</span>
              </h1>
              <div className="h-1 w-12 bg-blue-100 mx-auto mt-3 rounded-full"></div>
              <p className="text-slate-500 mt-4 font-medium">Social Media Marketing Suite</p>
            </div>
            
            {authPage === 'login' && (
              <LoginForm 
                onLogin={handleLogin} 
                onSwitch={() => setAuthPage('register')} 
                onForgot={() => setAuthPage('forgot-password')} 
              />
            )}
            {authPage === 'register' && (
              <RegisterForm 
                onSwitch={() => setAuthPage('login')} 
              />
            )}
            {authPage === 'forgot-password' && (
              <ForgotPasswordForm 
                onSwitch={() => setAuthPage('login')} 
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  return <Dashboard onLogout={handleLogout} />;
};

export default App;
