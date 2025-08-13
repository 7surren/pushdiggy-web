import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Eye, EyeOff, User, Shield, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const location = useLocation();
  const errorLocation = location.state?.error;
  const tabFromLocation = location.state?.tab;

  const [activeTab, setActiveTab] = useState(tabFromLocation || 'client');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (tabFromLocation) setActiveTab(tabFromLocation);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const result = await login(formData.email, formData.password, activeTab);
      if (result.success) {
        const { user } = result;
        if (user.role !== activeTab) {
          setError(`You are trying to log in as ${activeTab}, but your account is a ${user.role}.`);
          setIsLoading(false);
          return;
        }
        if (user.status && user.status !== 'active' && user.role === 'client') {
          setError('Your account is deactivated. Please contact support.');
          setIsLoading(false);
          return;
        }
        navigate(user.role === 'admin' ? '/admin-dashboard' : '/client-dashboard');
        setIsLoading(false);
      } else {
        setError(result.error || 'Login failed');
        setIsLoading(false);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 relative bg-gradient-to-br from-[#0a1f33] via-[#132d4e] to-[#0a1f33]">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="rounded-2xl shadow-2xl p-8 backdrop-blur-lg bg-white/10 border border-[#FFD700]/30">
          
          {/* Icon Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 border border-[#FFD700]/40 bg-[#FFD700]/10">
              {activeTab === 'client' ? (
                <User className="h-8 w-8 text-[#FFD700]" />
              ) : (
                <Shield className="h-8 w-8 text-[#FFD700]" />
              )}
            </div>
            <h2 className="text-3xl font-serif font-bold text-[#FFD700] mb-2">
              Welcome Back
            </h2>
            <p className="text-lg text-gray-300">
              Sign in as {activeTab === 'client' ? 'Client' : 'Admin'}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex rounded-xl p-1 mb-8 bg-[#FFD700]/10 border border-[#FFD700]/20">
            <button
              type="button"
              onClick={() => handleTabSwitch('client')}
              className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === 'client'
                  ? 'bg-gradient-to-r from-[#FFD700] to-[#d4af37] text-[#0a1f33] shadow-lg scale-105'
                  : 'text-[#FFD700] hover:bg-[#FFD700]/20'
              }`}
            >
              <User className="h-5 w-5 mr-2" />
              Client Login
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('admin')}
              className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === 'admin'
                  ? 'bg-gradient-to-r from-[#FFD700] to-[#d4af37] text-[#0a1f33] shadow-lg scale-105'
                  : 'text-[#FFD700] hover:bg-[#FFD700]/20'
              }`}
            >
              <Shield className="h-5 w-5 mr-2" />
              Admin Login
            </button>
          </div>

          {/* Error */}
          {(error || errorLocation) && (
            <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
                <span className="text-sm text-red-200">{error || errorLocation}</span>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#FFD700] mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-[#FFD700]/30 rounded-lg bg-white/5 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#FFD700] focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-[#FFD700] mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-[#FFD700]/30 rounded-lg bg-white/5 text-white placeholder-gray-400 pr-12 focus:ring-2 focus:ring-[#FFD700] focus:border-transparent"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#FFD700]/70 hover:text-[#FFD700]"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-300">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 border-gray-500 rounded text-[#FFD700] focus:ring-[#FFD700]"
                />
                <span>Remember me</span>
              </label>
              <a href="#" className="hover:underline text-[#FFD700]">
                Forgot your password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
                isLoading
                  ? 'bg-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#FFD700] to-[#d4af37] hover:from-[#d4af37] hover:to-[#FFD700] text-[#0a1f33]'
              }`}
            >
              {isLoading ? 'Signing in...' : `Sign in as ${activeTab === 'admin' ? 'Admin' : 'Client'}`}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center text-sm text-gray-300">
            <p>
              Don’t have an account?{' '}
              {activeTab === 'admin' ? (
                <Link to="/register/admin" className="text-[#FFD700] hover:underline">
                  Register as Admin
                </Link>
              ) : (
                <Link to="/register" className="text-[#FFD700] hover:underline">
                  Register as Client
                </Link>
              )}
            </p>
            <p className="mt-2">
              Need help?{' '}
              <a href="#" className="text-[#FFD700] hover:underline">
                Contact Support
                
              </a>
              
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
