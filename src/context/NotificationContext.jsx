import React, { createContext, useState, useEffect } from 'react';
import { getMockNotifications } from '../data/mockData';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('devhire_notifications');
    return saved ? JSON.parse(saved) : getMockNotifications();
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem('devhire_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Add toast notification
  const showToast = (message, type = 'success') => {
    const id = 'toast-' + Date.now();
    setToasts(prev => [...prev, { id, message, type }]);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 4000);
  };

  // Remove individual toast manually
  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  // Mark notification as read
  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => notif.id === id ? { ...notif, unread: false } : notif)
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, unread: false })));
  };

  // Delete notification
  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  // Add a new mock system notification
  const addSystemNotification = (title, description, type = 'update') => {
    const newNotif = {
      id: 'n-' + Date.now(),
      title,
      description,
      type,
      time: 'Just now',
      unread: true
    };
    setNotifications(prev => [newNotif, ...prev]);
    showToast(title, 'info');
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      toasts,
      showToast,
      removeToast,
      markAsRead,
      markAllAsRead,
      deleteNotification,
      addSystemNotification
    }}>
      {children}
    </NotificationContext.Provider>
  );
};
