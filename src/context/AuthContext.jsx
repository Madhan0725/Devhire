import React, { createContext, useState, useEffect } from 'react';
import { defaultProfile } from '../data/mockData';
import { authService } from '../services/firebase';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    uid: 'user-default-alex',
    displayName: defaultProfile.name,
    email: defaultProfile.email,
    photoURL: defaultProfile.photo,
    emailVerified: true,
    profile: defaultProfile
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sign In
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const loggedUser = await authService.login(email, password);
      setUser(loggedUser);
      localStorage.setItem('auth_user', JSON.stringify(loggedUser));
      setLoading(false);
      return loggedUser;
    } catch (err) {
      setError(err.message || 'Login failed.');
      setLoading(false);
      throw err;
    }
  };

  // Register
  const register = async (email, password, name) => {
    setLoading(true);
    setError(null);
    try {
      const loggedUser = await authService.register(email, password, name);
      setUser(loggedUser);
      localStorage.setItem('auth_user', JSON.stringify(loggedUser));
      setLoading(false);
      return loggedUser;
    } catch (err) {
      setError(err.message || 'Registration failed.');
      setLoading(false);
      throw err;
    }
  };

  // Google Sign In
  const signInWithGoogle = async () => {
    setLoading(true);
    setError(null);
    try {
      const loggedUser = await authService.signInWithGoogle();
      setUser(loggedUser);
      localStorage.setItem('auth_user', JSON.stringify(loggedUser));
      setLoading(false);
      return loggedUser;
    } catch (err) {
      setError(err.message || 'Google Sign In failed.');
      setLoading(false);
      throw err;
    }
  };

  // Verify Email
  const verifyEmail = async (enteredCode) => {
    if (!user) return;
    setLoading(true);
    try {
      await authService.verifyEmail(user.uid, enteredCode);
      setUser(prev => {
        if (!prev) return null;
        const updated = { ...prev, emailVerified: true };
        localStorage.setItem('auth_user', JSON.stringify(updated));
        return updated;
      });
      setLoading(false);
      return true;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  // Resend Email Verification Code
  const resendVerificationEmail = async () => {
    if (!user) return;
    try {
      await authService.resendVerificationEmail(user.uid, user.email, user.displayName);
      return true;
    } catch (err) {
      throw err;
    }
  };

  // Forgot Password
  const forgotPassword = async (email) => {
    setLoading(true);
    setError(null);
    try {
      await authService.forgotPassword(email);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.message || 'Reset password request failed.');
      setLoading(false);
      throw err;
    }
  };

  // Sign Out
  const logout = async () => {
    console.log('[AuthContext] Logout action ignored. Auth system is bypassed.');
  };

  // Update Profile Info
  const updateProfile = async (updatedProfile) => {
    if (!user) return;
    try {
      await authService.updateUserProfile(user.uid, updatedProfile);
      setUser(prev => {
        if (!prev) return null;
        const updated = {
          ...prev,
          displayName: updatedProfile.name || prev.displayName,
          profile: { ...prev.profile, ...updatedProfile }
        };
        localStorage.setItem('auth_user', JSON.stringify(updated));
        return updated;
      });
    } catch (err) {
      console.error('Failed to update profile:', err);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      error,
      login,
      register,
      signInWithGoogle,
      verifyEmail,
      resendVerificationEmail,
      forgotPassword,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

