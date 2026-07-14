import React, { useState, useEffect, useContext, useRef } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  ClipboardList,
  Compass,
  GraduationCap,
  Calendar as CalendarIcon,
  BarChart3,
  User,
  Settings as SettingsIcon,
  LogOut,
  Bell,
  Sun,
  Moon,
  Search,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  Command
} from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import { NotificationContext } from '../context/NotificationContext';
import ToastContainer from '../components/UI/ToastContainer'; // Let's check: we named it Toast.jsx but exported ToastContainer, let's rename our import or write the file as ToastContainer

export const DashboardLayout = () => {
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const { notifications, markAsRead, markAllAsRead } = useContext(NotificationContext);
  
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const location = useLocation();
  const navigate = useNavigate();
  
  const profileRef = useRef(null);
  const notificationsRef = useRef(null);

  // Click outside handlers
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Resume Builder', path: '/resume-builder', icon: <FileText className="w-5 h-5" /> },
    { name: 'Job Tracker', path: '/job-tracker', icon: <ClipboardList className="w-5 h-5" /> },
    { name: 'AI Career Coach', path: '/ai-career-coach', icon: <Compass className="w-5 h-5" />, premium: true },
    { name: 'Interview Prep', path: '/interview-prep', icon: <GraduationCap className="w-5 h-5" /> },
    { name: 'Calendar', path: '/calendar', icon: <CalendarIcon className="w-5 h-5" /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { name: 'Settings', path: '/settings', icon: <SettingsIcon className="w-5 h-5" /> },
  ];

  // Breadcrumbs Generator
  const pathnames = location.pathname.split('/').filter((x) => x);
  const breadcrumbItems = pathnames.map((name, index) => {
    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
    const isLast = index === pathnames.length - 1;
    const displayName = name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    
    return (
      <React.Fragment key={name}>
        <ChevronRight className="w-4 h-4 text-slate-400 mx-1 flex-shrink-0" />
        {isLast ? (
          <span className="text-slate-900 dark:text-white font-medium truncate max-w-[120px] sm:max-w-[200px]">{displayName}</span>
        ) : (
          <Link to={routeTo} className="hover:text-slate-900 dark:hover:text-white truncate max-w-[120px] sm:max-w-[200px]">
            {displayName}
          </Link>
        )}
      </React.Fragment>
    );
  });

  const unreadNotifCount = notifications.filter(n => n.unread).length;

  const handleNavClick = (path) => {
    navigate(path);
    setMobileSidebarOpen(false);
  };

  // Global search elements
  const allSearchable = [
    { title: 'Dashboard Analytics', type: 'Page', url: '/dashboard' },
    { title: 'Resume ATS Compatibility Analyzer', type: 'Page', url: '/resume-builder' },
    { title: 'Upload Resume File', type: 'Action', url: '/resume-builder' },
    { title: 'Job Application Pipelines', type: 'Page', url: '/job-tracker' },
    { title: 'Add Job Application Entry', type: 'Action', url: '/job-tracker' },
    { title: 'AI Career Review', type: 'Page', url: '/career-coach' },
    { title: 'Technical Interview Prep', type: 'Page', url: '/interview-prep' },
    { title: 'Mock Live Interview Practice', type: 'Page', url: '/interview-prep' },
    { title: 'Hiring Calendar & Deadlines', type: 'Page', url: '/calendar' },
    { title: 'Analytics Insights', type: 'Page', url: '/analytics' },
    { title: 'User Settings', type: 'Page', url: '/settings' },
  ];

  const searchResults = searchQuery === '' 
    ? allSearchable.slice(0, 5)
    : allSearchable.filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-[#030712]">
      {/* Global Toast component wrapper */}
      <ToastContainer />

      {/* Global Search Palette (Command Menu) */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              className="w-full max-w-lg overflow-hidden rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 dark:border-slate-800/80">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search pages, tools, or actions..."
                  className="w-full bg-transparent border-0 outline-none text-slate-900 dark:text-white text-sm placeholder-slate-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <kbd className="hidden sm:inline-flex items-center gap-0.5 text-xs text-slate-400 border border-slate-200 dark:border-slate-800 px-1.5 py-0.5 rounded-lg bg-slate-50 dark:bg-slate-900">
                  ESC
                </kbd>
              </div>
              <div className="p-2 max-h-[300px] overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        navigate(item.url);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-100/60 dark:hover:bg-slate-800/60 flex items-center justify-between text-sm transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <Command className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-700 dark:text-slate-200">{item.title}</span>
                      </div>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        {item.type}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="text-center py-8 text-sm text-slate-400">
                    No results found for "{searchQuery}"
                  </div>
                )}
              </div>
            </motion.div>
            <div className="absolute inset-0 -z-10" onClick={() => { setSearchOpen(false); setSearchQuery(''); }} />
          </div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 260 : 76 }}
        className="hidden md:flex flex-col flex-shrink-0 h-full border-r border-slate-200 dark:border-slate-900 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl transition-all duration-300 relative z-30"
      >
        {/* Brand Logo */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-200/60 dark:border-slate-900/60">
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-indigo-500/20">
              D
            </div>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-bold text-lg font-display tracking-tight bg-gradient-to-r from-slate-900 to-indigo-950 dark:from-white dark:to-indigo-200 bg-clip-text text-transparent"
              >
                DevHire
              </motion.span>
            )}
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 py-6 overflow-y-auto px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.path)}
                className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 relative group ${
                  isActive 
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20 font-medium' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900/40'
                }`}
              >
                <div className="flex-shrink-0">{item.icon}</div>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="ml-3 text-sm truncate flex items-center justify-between w-full"
                  >
                    <span>{item.name}</span>
                    {item.premium && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center gap-0.5 uppercase tracking-wide">
                        <Sparkles className="w-2.5 h-2.5" /> AI
                      </span>
                    )}
                  </motion.span>
                )}
                {/* Tooltip on collapse */}
                {!sidebarOpen && (
                  <div className="absolute left-16 bg-slate-900 text-white text-xs py-1.5 px-2.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-md">
                    {item.name}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Settings Link at Bottom */}
        <Link to="/settings" className="p-4 border-t border-slate-200/60 dark:border-slate-900/60 bg-slate-50/30 dark:bg-slate-900/10 block hover:bg-slate-100/50 dark:hover:bg-slate-900/40 transition-colors">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center">
              <SettingsIcon className="w-5 h-5" />
            </div>
            {sidebarOpen && (
              <div className="flex-grow min-w-0 text-left">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-snug">
                  Settings
                </p>
                <p className="text-[10px] text-slate-400">
                  Manage Account
                </p>
              </div>
            )}
          </div>
        </Link>
      </motion.aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-40 md:hidden flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-[260px] max-w-sm h-full bg-white dark:bg-slate-950 flex flex-col p-5 shadow-2xl border-r border-slate-200 dark:border-slate-900"
            >
              <div className="flex items-center justify-between mb-8">
                <Link to="/dashboard" className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-black text-lg">
                    D
                  </div>
                  <span className="font-bold text-lg font-display tracking-tight text-slate-900 dark:text-white">DevHire</span>
                </Link>
                <button onClick={() => setMobileSidebarOpen(false)} className="text-slate-400 p-1 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 space-y-1.5 overflow-y-auto">
                {navItems.map((item) => {
                  const isActive = location.pathname.startsWith(item.path);
                  return (
                    <button
                      key={item.name}
                      onClick={() => handleNavClick(item.path)}
                      className={`w-full flex items-center p-3 rounded-xl transition-all ${
                        isActive 
                          ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20 font-medium' 
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900/40'
                      }`}
                    >
                      <div className="flex-shrink-0">{item.icon}</div>
                      <span className="ml-3 text-sm flex items-center justify-between w-full">
                        <span>{item.name}</span>
                        {item.premium && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-gradient-to-r from-amber-500 to-orange-500 text-white uppercase">
                            AI
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <Link to="/settings" onClick={() => setMobileSidebarOpen(false)} className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3 hover:opacity-80 transition-opacity">
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center">
                  <SettingsIcon className="w-5 h-5" />
                </div>
                <div className="flex-grow min-w-0 text-left">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">
                    Settings
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    Manage Account
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-900/60 relative z-20">
          {/* Left: Breadcrumbs & Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSidebarOpen(prev => !prev)}
              className="hidden md:block text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 overflow-hidden whitespace-nowrap">
              <Link to="/dashboard" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                DevHire
              </Link>
              {breadcrumbItems}
            </nav>
          </div>

          {/* Right: Search, Dark Mode, Notifications, Profile */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Search Input Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 border border-slate-200 dark:border-slate-900 px-3 py-1.5 rounded-xl bg-slate-50/50 dark:bg-slate-900/40 hover:bg-slate-100/50 dark:hover:bg-slate-900/80 transition-all w-24 sm:w-48 text-left"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden md:inline-flex ml-auto items-center gap-0.5 text-[10px] font-bold text-slate-400 border border-slate-200 dark:border-slate-800 px-1 py-0.2 rounded-md bg-white dark:bg-slate-950">
                ⌘K
              </kbd>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200/50 dark:border-slate-800/50 text-slate-500 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-900/60 hover:text-slate-900 dark:hover:text-white transition-all"
            >
              {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Notifications Menu */}
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-xl border border-slate-200/50 dark:border-slate-800/50 text-slate-500 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-900/60 hover:text-slate-900 dark:hover:text-white transition-all relative"
              >
                <Bell className="w-4.5 h-4.5" />
                {unreadNotifCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-950" />
                )}
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2.5 w-80 sm:w-96 rounded-2xl glass-panel border border-slate-200 dark:border-slate-900 shadow-2xl p-4 flex flex-col z-50"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-850">
                      <span className="font-semibold text-sm text-slate-800 dark:text-white font-display">Notifications</span>
                      <button onClick={markAllAsRead} className="text-xs text-indigo-500 hover:text-indigo-600 font-medium">
                        Mark all as read
                      </button>
                    </div>

                    <div className="my-2 max-h-[300px] overflow-y-auto space-y-1">
                      {notifications.length > 0 ? (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            onClick={() => markAsRead(notif.id)}
                            className={`p-3 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-900/40 transition-colors text-left flex items-start gap-2.5 cursor-pointer relative ${
                              notif.unread ? 'bg-indigo-50/20 dark:bg-indigo-950/5' : ''
                            }`}
                          >
                            {notif.unread && (
                              <div className="absolute top-4.5 left-1 w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            )}
                            <div className="flex-grow pl-1">
                              <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{notif.title}</h4>
                              <p className="text-[11px] text-slate-500 dark:text-slate-450 mt-0.5 leading-snug">{notif.description}</p>
                              <span className="text-[9px] text-slate-400 mt-1 block">{notif.time}</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="py-8 text-center text-xs text-slate-400">
                          No notifications.
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Settings Link */}
            <Link
              to="/settings"
              className="p-2 rounded-xl border border-slate-200/50 dark:border-slate-800/50 text-slate-500 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-900/60 hover:text-slate-900 dark:hover:text-white transition-all flex items-center justify-center"
            >
              <SettingsIcon className="w-4.5 h-4.5" />
            </Link>
          </div>
        </header>

        {/* Dynamic Route Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 dot-grid">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
