import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import Button from '../../components/UI/Button';
import { User, Mail, Lock, UserPlus } from 'lucide-react';

export const Register = () => {
  const { register, loading, error } = useContext(AuthContext);
  const { showToast } = useContext(NotificationContext);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Password strength check
  const getPasswordStrength = () => {
    if (!password) return { label: 'Empty', color: 'bg-transparent', score: 0 };
    let score = 0;
    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) return { label: 'Weak', color: 'bg-rose-500 w-1/4', score };
    if (score === 2) return { label: 'Medium', color: 'bg-amber-500 w-2/4', score };
    if (score === 3) return { label: 'Strong', color: 'bg-indigo-500 w-3/4', score };
    return { label: 'Excellent', color: 'bg-emerald-500 w-full', score };
  };

  const strength = getPasswordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (strength.score < 2) {
      showToast('Please choose a stronger password.', 'warning');
      return;
    }
    try {
      await register(email, password, name);
      showToast('Account created! Verification code sent to your email.', 'success');
      navigate('/email-verification');
    } catch (err) {
      showToast('Registration failed. Please check credentials.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-2xl font-bold font-display text-white">Create Account</h2>
        <p className="text-sm text-slate-400">Join DevHire and supercharge your job search</p>
      </div>

      {error && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-455 text-xs rounded-xl text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Full Name</label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              required
              placeholder="Alex Rivera"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/60 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="email"
              required
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/60 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Password</label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/60 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          </div>
          {/* Password strength meter */}
          {password && (
            <div className="space-y-1 mt-1">
              <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-300 ${strength.color}`} />
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-400">Password Strength:</span>
                <span className={`font-semibold ${
                  strength.label === 'Weak' ? 'text-rose-500' :
                  strength.label === 'Medium' ? 'text-amber-500' :
                  strength.label === 'Strong' ? 'text-indigo-400' : 'text-emerald-500'
                }`}>{strength.label}</span>
              </div>
            </div>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full py-2.5 mt-2"
          loading={loading}
          iconRight={<UserPlus className="w-4 h-4" />}
        >
          Create Account
        </Button>
      </form>

      {/* Redirect */}
      <p className="text-xs text-center text-slate-400 mt-4">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-400 hover:text-indigo-300 hover:underline font-semibold">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default Register;
