import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import Button from '../../components/UI/Button';
import { ShieldCheck, RefreshCw, Check } from 'lucide-react';

export const EmailVerification = () => {
  const { verifyEmail, resendVerificationEmail, loading, user } = useContext(AuthContext);
  const { showToast } = useContext(NotificationContext);
  const navigate = useNavigate();

  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(30);

  // Countdown timer for resending email
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(prev => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return;
    
    const newCode = [...code];
    newCode[index] = element.value;
    setCode(newCode);

    // Focus next input
    if (element.nextSibling && element.value !== '') {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      const newCode = [...code];
      newCode[index] = '';
      setCode(newCode);
      
      // Focus previous input
      if (e.target.previousSibling) {
        e.target.previousSibling.focus();
      }
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const enteredCode = code.join('');
    if (enteredCode.length < 6) {
      showToast('Please enter the complete 6-digit code.', 'warning');
      return;
    }
    
    try {
      await verifyEmail(enteredCode);
      showToast('Email verified successfully! Welcome to DevHire.', 'success');
      navigate('/dashboard');
    } catch (err) {
      showToast(err.message || 'Verification failed. Please try again.', 'error');
    }
  };

  const handleResend = async () => {
    setCountdown(30);
    try {
      await resendVerificationEmail();
      showToast('A new verification email has been sent. Please check your inbox.', 'info');
    } catch (err) {
      showToast('Failed to resend verification email: ' + err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-2xl font-bold font-display text-white">Verify Email</h2>
        <p className="text-sm text-slate-400">
          We sent a verification code to <strong className="text-slate-200">{user?.email || 'your email'}</strong>. Enter it below to unlock access.
        </p>
      </div>

      <form onSubmit={handleVerify} className="space-y-6">
        {/* Code Inputs */}
        <div className="flex justify-between gap-2 max-w-xs mx-auto">
          {code.map((num, idx) => (
            <input
              key={idx}
              type="text"
              maxLength="1"
              value={num}
              onChange={(e) => handleChange(e.target, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className="w-11 h-12 text-center text-lg font-bold bg-slate-900 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          ))}
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full py-2.5"
          loading={loading}
          iconRight={<Check className="w-4 h-4" />}
        >
          Verify Account
        </Button>
      </form>

      {/* Resend Actions */}
      <div className="text-center space-y-3">
        <div className="text-xs text-slate-400">
          Didn't receive the email?
        </div>
        {countdown > 0 ? (
          <p className="text-xs text-slate-500">
            Resend code in <span className="font-semibold text-slate-300">{countdown}s</span>
          </p>
        ) : (
          <button
            onClick={handleResend}
            className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Resend Code
          </button>
        )}
      </div>
    </div>
  );
};

export default EmailVerification;
