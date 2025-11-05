import React, { useState } from 'react';
import { Home, HelpCircle } from 'lucide-react';
import { api } from '../api';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Mock auth for frontend development - remove this when backend is ready
  const mockAuth = async () => {
    const mockUser = {
      id: 1,
      fullName: formData.fullName || 'Test User',
      email: formData.email,
      phoneNumber: formData.phoneNumber
    };
    const mockToken = 'mock-jwt-token';
    return { data: { user: mockUser, token: mockToken } };
  };

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      let res;
      
      // Use mock auth for now, replace with real API calls when backend is ready
      if (isLogin) {
        // Replace mockAuth with real API call when backend is ready
        // res = await api.post('/api/auth/login', {
        //   email: formData.email,
        //   password: formData.password
        // });
        res = await mockAuth();
      } else {
        // Replace mockAuth with real API call when backend is ready
        // res = await api.post('/api/auth/register', {
        //   fullName: formData.fullName,
        //   email: formData.email,
        //   phoneNumber: formData.phoneNumber,
        //   password: formData.password
        // });
        res = await mockAuth();
      }

      // Store auth data
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      // Reset form
      setFormData({ fullName: '', email: '', phoneNumber: '', password: '' });
      
      // Force a page reload to trigger App.jsx's authentication check
      window.location.reload();
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.error || err.message || 'Unknown error';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = (mode) => {
    setIsLogin(mode === 'login');
    setFormData({
      fullName: '',
      email: '',
      phoneNumber: '',
      password: ''
    });
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-500 to-purple-600 flex items-center justify-center p-4 relative">
      {/* Help button */}
      <button className="fixed bottom-6 right-6 bg-gray-900 bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all">
        <HelpCircle className="w-6 h-6" />
      </button>

      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white p-4 rounded-3xl shadow-lg mb-6">
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-4 rounded-2xl">
              <Home className="w-12 h-12 text-yellow-400" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-2">RoomSync</h1>
          <p className="text-purple-200 text-lg">Split chores. Share costs. Stay synced.</p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-500">
              {isLogin ? 'Login to access your account' : 'Register to get started'}
            </p>
          </div>

          {/* Toggle Buttons */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => toggleMode('login')}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                isLogin
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => toggleMode('register')}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                !isLogin
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Register
            </button>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="9876543210"
                  className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-gray-50 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            {error && <div className="text-sm text-red-600">{error}</div>}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 mt-6 disabled:opacity-60"
            >
              {loading ? 'Please wait...' : isLogin ? 'Login' : 'Sign Up'}
            </button>
          </div>

          {isLogin && (
            <p className="text-center text-sm text-gray-500 mt-4">
              Don't have an account? Click Register above to create one.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}