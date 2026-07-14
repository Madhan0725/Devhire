import React, { useContext, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { Sparkles } from 'lucide-react';
import ToastContainer from '../components/UI/ToastContainer';

export const AuthLayout = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen w-full bg-slate-900 text-white flex items-center justify-center p-4 relative overflow-hidden dot-grid">
      <ToastContainer />

      {/* Floating glowing background shapes */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-[100px] animate-glow -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-purple-500/20 rounded-full blur-[120px] animate-glow -z-10" style={{ animationDelay: '2s' }} />

      <div className="w-full max-w-md z-10 flex flex-col items-center">
        {/* Brand Header */}
        <div className="flex items-center gap-2 mb-8 select-none">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-500/30">
            D
          </div>
          <span className="font-extrabold text-2xl tracking-tight font-display bg-gradient-to-r from-white via-indigo-100 to-violet-200 bg-clip-text text-transparent flex items-center gap-1.5">
            DevHire <Sparkles className="w-4 h-4 text-violet-400" />
          </span>
        </div>

        {/* Central Auth Glassmorphic Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full p-8 rounded-3xl bg-slate-950/65 backdrop-blur-2xl border border-slate-800 shadow-2xl relative"
        >
          <Outlet />
        </motion.div>

        {/* Bottom Credits */}
        <p className="text-xs text-slate-500 mt-8 text-center">
          © {new Date().getFullYear()} DevHire Inc. Powered by advanced AI models.
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;
