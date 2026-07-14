import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { ThemeContext } from '../../context/ThemeContext';
import { AuthContext } from '../../context/AuthContext';
import { NotificationContext } from '../../context/NotificationContext';
import { SettingsContext } from '../../context/SettingsContext';
import { getInitialJobs } from '../../data/mockData';
import {
  Settings as SettingsIcon,
  Bell,
  Sun,
  Moon,
  Globe,
  Lock,
  Eye,
  Trash2,
  AlertTriangle,
  X
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const Settings = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  const { logout } = useContext(AuthContext);
  const { showToast } = useContext(NotificationContext);
  const {
    region, setRegion,
    currency, setCurrency,
    language, setLanguage
  } = useContext(SettingsContext);
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState({
    interviews: true,
    updates: true,
    newsletters: false,
    offers: true
  });

  const [privacy, setPrivacy] = useState({
    publicProfile: false,
    shareStats: true
  });

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleSaveSettings = () => {
    showToast('Settings saved successfully!', 'success');
  };

  return (
    <div className="space-y-6 text-left">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Settings <SettingsIcon className="w-7 h-7 text-indigo-500" />
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Customize application themes, notifications, languages, and security credentials.
        </p>
      </div>

      {/* Settings Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Theme Settings */}
        <Card hover={false} className="space-y-4">
          <h3 className="font-bold text-sm font-display text-slate-850 dark:text-white flex items-center gap-2">
            {theme === 'dark' ? <Moon className="w-4.5 h-4.5 text-indigo-500" /> : <Sun className="w-4.5 h-4.5 text-indigo-500" />}
            Theme Mode
          </h3>
          <p className="text-xs text-slate-500">Choose how DevHire looks on your screen:</p>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setTheme('light')}
              className={`p-4 rounded-2xl border text-center font-semibold text-xs transition-all flex flex-col items-center gap-2 ${
                theme === 'light'
                  ? 'border-indigo-500 bg-indigo-50/50 text-indigo-600'
                  : 'border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-900 text-slate-500 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Sun className="w-6 h-6" />
              Light Mode
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-2xl border text-center font-semibold text-xs transition-all flex flex-col items-center gap-2 ${
                theme === 'dark'
                  ? 'border-indigo-500 bg-indigo-500/5 text-indigo-400'
                  : 'border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-900 text-slate-500 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Moon className="w-6 h-6" />
              Dark Mode
            </button>
          </div>
        </Card>

        {/* Notifications Toggles */}
        <Card hover={false} className="space-y-4">
          <h3 className="font-bold text-sm font-display text-slate-850 dark:text-white flex items-center gap-2">
            <Bell className="w-4.5 h-4.5 text-indigo-500" /> Notifications
          </h3>
          <p className="text-xs text-slate-500">Toggle push alerts for system updates:</p>
          
          <div className="space-y-3">
            {[
              { key: 'interviews', title: 'Interview Reminders', desc: 'Alert me 2 hours prior to scheduled interviews.' },
              { key: 'updates', title: 'Application Updates', desc: 'Notify when status shifts between columns.' },
              { key: 'offers', title: 'Offer updates', desc: 'Instant toast alerts when offer letter drops.' },
              { key: 'newsletters', title: 'Career Coach Digest', desc: 'Monthly recommendations newsletter.' }
            ].map(item => (
              <label key={item.key} className="flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <h5 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{item.title}</h5>
                  <p className="text-[10px] text-slate-500 mt-0.5">{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={(e) => setNotifications(prev => ({ ...prev, [item.key]: e.target.checked }))}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-800 text-indigo-600 focus:ring-indigo-500 mt-0.5"
                />
              </label>
            ))}
          </div>
        </Card>

      </div>

      {/* Save Settings Bar */}
      <div className="flex justify-end pt-4 border-t border-slate-250 mt-6">
        <Button onClick={handleSaveSettings} variant="primary">
          Save All Settings
        </Button>
      </div>

    </div>
  );
};

export default Settings;
