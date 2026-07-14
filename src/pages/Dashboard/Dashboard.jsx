import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../components/UI/Card';
import { Badge } from '../../components/UI/Badge';
import { Skeleton } from '../../components/UI/Skeleton';
import { JobContext } from '../../context/JobContext';
import { AuthContext } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';
import { SettingsContext } from '../../context/SettingsContext';
import {
  Briefcase,
  Calendar as CalendarIcon,
  CheckCircle2,
  XCircle,
  FileText,
  Flame,
  ArrowUpRight,
  TrendingUp,
  Clock
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';

export const Dashboard = () => {
  const { jobs } = useContext(JobContext);
  const { user } = useContext(AuthContext);
  const { isDark } = useContext(ThemeContext);
  const { region } = useContext(SettingsContext);

  const [loading, setLoading] = useState(true);

  // Simulate dashboard loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton variant="rect" className="h-44 rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Skeleton variant="rect" className="h-28 rounded-2xl" />
          <Skeleton variant="rect" className="h-28 rounded-2xl" />
          <Skeleton variant="rect" className="h-28 rounded-2xl" />
          <Skeleton variant="rect" className="h-28 rounded-2xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton variant="rect" className="lg:col-span-2 h-[350px] rounded-2xl" />
          <div className="space-y-6">
            <Skeleton variant="rect" className="h-44 rounded-2xl" />
            <Skeleton variant="rect" className="h-48 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  // Count Job Statuses
  const totalApps = jobs.length;
  const interviewsCount = jobs.filter(j => j.status === 'Interview').length;
  const offersCount = jobs.filter(j => j.status === 'Offer').length;
  const rejectionsCount = jobs.filter(j => j.status === 'Rejected').length;

  // Mock Resume Score
  const resumeScore = 82;

  // Daily productivity (mock count of actions done e.g. jobs applied + prep questions checked)
  const dailyProductivity = 75; // percentage

  // Recharts Data: Weekly Applications
  const weeklyData = [
    { name: 'Mon', applications: 2 },
    { name: 'Tue', applications: 4 },
    { name: 'Wed', applications: 1 },
    { name: 'Thu', applications: 3 },
    { name: 'Fri', applications: 5 },
    { name: 'Sat', applications: 0 },
    { name: 'Sun', applications: 1 },
  ];

  // Recent activity list
  const recentActivities = [
    { id: 1, type: 'status', text: `Moved ${region === 'in' ? 'Razorpay' : 'Stripe'} application to "Interview" stage`, time: '2 hours ago', icon: <CalendarIcon className="w-4 h-4 text-amber-500" />, badge: 'Interview' },
    { id: 2, type: 'applied', text: `Submitted new application to ${region === 'in' ? 'Zomato' : 'Notion'}`, time: '1 day ago', icon: <Briefcase className="w-4 h-4 text-indigo-500" />, badge: 'Applied' },
    { id: 3, type: 'mock', text: 'Completed React Fiber mock prep screen', time: '2 days ago', icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />, badge: 'Completed' },
    { id: 4, type: 'resume', text: 'Uploaded Resume_v2.pdf and scanned ATS score', time: '3 days ago', icon: <FileText className="w-4 h-4 text-purple-500" />, badge: 'Scanned' }
  ];

  const stats = [
    { title: 'Total Applications', value: totalApps, icon: <Briefcase className="w-5 h-5 text-indigo-500" />, color: 'from-indigo-500/10 to-indigo-600/5 text-indigo-600 dark:text-indigo-400' },
    { title: 'Interviews Scheduled', value: interviewsCount, icon: <CalendarIcon className="w-5 h-5 text-amber-500" />, color: 'from-amber-500/10 to-amber-600/5 text-amber-600 dark:text-amber-400' },
    { title: 'Offers Received', value: offersCount, icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />, color: 'from-emerald-500/10 to-emerald-600/5 text-emerald-600 dark:text-emerald-400' },
    { title: 'Rejected Applications', value: rejectionsCount, icon: <XCircle className="w-5 h-5 text-rose-500" />, color: 'from-rose-500/10 to-rose-600/5 text-rose-600 dark:text-rose-455' }
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 p-6 md:p-8 text-white border border-slate-800 shadow-xl"
      >
        <div className="relative z-10 space-y-2 md:max-w-xl">
          <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30">
            Hiring Season Active
          </Badge>
          <h1 className="text-2xl md:text-4xl font-extrabold font-display leading-tight bg-gradient-to-r from-indigo-400 via-violet-300 to-pink-300 bg-clip-text text-transparent">
            Welcome back!
          </h1>
          <p className="text-sm md:text-base text-slate-300">
            Your DevHire dashboard is up to date. You have <span className="text-indigo-300 font-semibold">{interviewsCount} interviews</span> scheduled this week and <span className="text-emerald-400 font-semibold">{offersCount} pending offer</span>.
          </p>
        </div>

        {/* Floating gradient circles */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/15 rounded-full blur-[80px] pointer-events-none -z-10" />
        <div className="absolute right-20 bottom-0 w-60 h-60 bg-violet-500/15 rounded-full blur-[60px] pointer-events-none -z-10" />
      </motion.div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover={true} className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">{stat.title}</p>
                <h3 className="text-3xl font-bold font-display text-slate-900 dark:text-white">{stat.value}</h3>
              </div>
              <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${stat.color}`}>
                {stat.icon}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Analytics & Progress grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Applications Chart */}
        <Card className="lg:col-span-2 flex flex-col justify-between" hover={false}>
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <Card.Title>Application Pipeline</Card.Title>
                <Card.Description>Weekly application submissions activity</Card.Description>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full font-semibold">
                <TrendingUp className="w-3.5 h-3.5" /> +25% this week
              </div>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                  <XAxis 
                    dataKey="name" 
                    stroke={isDark ? '#64748b' : '#94a3b8'} 
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis 
                    stroke={isDark ? '#64748b' : '#94a3b8'} 
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#0f172a' : '#ffffff',
                      borderColor: isDark ? '#1e293b' : '#e2e8f0',
                      color: isDark ? '#ffffff' : '#000000',
                      borderRadius: '12px',
                      fontSize: '12px'
                    }}
                    cursor={{ fill: isDark ? 'rgba(30, 41, 59, 0.3)' : 'rgba(226, 232, 240, 0.4)' }}
                  />
                  <Bar dataKey="applications" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Resume Score & Daily Productivity */}
        <div className="space-y-6">
          {/* Resume Score */}
          <Card hover={true} className="flex items-center gap-6">
            {/* SVG circle progress */}
            <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-full -rotate-95">
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  className="stroke-slate-100 dark:stroke-slate-800"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  className="stroke-indigo-500"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="238.7"
                  strokeDashoffset={238.7 - (238.7 * resumeScore) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-bold font-display text-slate-900 dark:text-white">{resumeScore}</span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase">ATS</span>
              </div>
            </div>
            <div className="space-y-1">
              <h4 className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                Resume Health <ArrowUpRight className="w-4 h-4 text-indigo-500" />
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                Your ATS compatibility is high. Add "Webpack" to reach 90+ compatibility score.
              </p>
            </div>
          </Card>

          {/* Daily Productivity */}
          <Card hover={true} className="flex items-center gap-6">
            <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-full -rotate-95">
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  className="stroke-slate-100 dark:stroke-slate-800"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  className="stroke-emerald-500"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="238.7"
                  strokeDashoffset={238.7 - (238.7 * dailyProductivity) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center text-emerald-500">
                <Flame className="w-7 h-7 fill-emerald-500/10" />
              </div>
            </div>
            <div className="space-y-1">
              <h4 className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                Daily Focus <span className="text-emerald-500 text-xs font-bold">{dailyProductivity}%</span>
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                You've solved 2/3 scheduled mock questions and updated 1 job application status today.
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Activity Timeline */}
      <Card hover={false}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <Card.Title>Recent Activity</Card.Title>
            <Card.Description>Chronological log of your progress</Card.Description>
          </div>
          <Clock className="w-5 h-5 text-slate-400" />
        </div>

        <div className="relative pl-6 border-l border-slate-200 dark:border-slate-800/80 space-y-6">
          {recentActivities.map((act) => (
            <div key={act.id} className="relative group">
              {/* timeline node */}
              <div className="absolute -left-[37px] top-1.5 p-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl group-hover:border-indigo-500 transition-colors">
                {act.icon}
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 pl-2">
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{act.text}</p>
                  <span className="text-xs text-slate-400">{act.time}</span>
                </div>
                <Badge variant="primary" className="self-start sm:self-center">
                  {act.badge}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
