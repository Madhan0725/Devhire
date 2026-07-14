import React, { useContext } from 'react';
import { Card } from '../../components/UI/Card';
import { ThemeContext } from '../../context/ThemeContext';
import { mockAnalyticsData } from '../../data/mockData';
import {
  BarChart3,
  TrendingUp,
  PieChart as PieIcon,
  Compass,
  Zap,
  Activity
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';

export const Analytics = () => {
  const { isDark } = useContext(ThemeContext);
  
  const data = mockAnalyticsData;

  const tooltipStyles = {
    contentStyle: {
      backgroundColor: isDark ? '#0f172a' : '#ffffff',
      borderColor: isDark ? '#1e293b' : '#e2e8f0',
      color: isDark ? '#ffffff' : '#000000',
      borderRadius: '12px',
      fontSize: '12px'
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Title block */}
      <div>
        <h1 className="text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Analytics Insights <BarChart3 className="w-7 h-7 text-indigo-500" />
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Monitor your job search pipeline performance metrics, conversion ratios, and technical skills grading.
        </p>
      </div>

      {/* Grid: 2 columns top, 2 columns bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Applications per Month (Line Chart) */}
        <Card hover={false} className="flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <Card.Title>Applications Trend</Card.Title>
              <Card.Description>Monthly application submission logs</Card.Description>
            </div>
            <TrendingUp className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.monthlyApplications} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                <XAxis dataKey="name" stroke={isDark ? '#64748b' : '#94a3b8'} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={isDark ? '#64748b' : '#94a3b8'} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip {...tooltipStyles} />
                <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Skills Radar (Radar Chart) */}
        <Card hover={false} className="flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <Card.Title>Technical Alignment</Card.Title>
              <Card.Description>AI assessment of skills category strength</Card.Description>
            </div>
            <Compass className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="h-[250px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" r="80%" data={data.skillsRadar}>
                <PolarGrid stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                <PolarAngleAxis dataKey="subject" stroke={isDark ? '#94a3b8' : '#64748b'} fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke={isDark ? '#4b5563' : '#cbd5e1'} fontSize={8} />
                <Radar name="My Skills" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.2} />
                <Radar name="Market Target" dataKey="B" stroke="#6366f1" fill="#6366f1" fillOpacity={0.1} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Company-wise Applications (Bar Chart) */}
        <Card hover={false} className="flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <Card.Title>Target Segments</Card.Title>
              <Card.Description>Distribution across firm types</Card.Description>
            </div>
            <Zap className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.companyApplications} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                <XAxis dataKey="company" stroke={isDark ? '#64748b' : '#94a3b8'} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={isDark ? '#64748b' : '#94a3b8'} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip {...tooltipStyles} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Offer Ratio (Pie Chart) */}
        <Card hover={false} className="flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <Card.Title>Conversion Ratios</Card.Title>
              <Card.Description>Proportion of offers vs applications</Card.Description>
            </div>
            <PieIcon className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="h-[250px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.offerRatio}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.offerRatio.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip {...tooltipStyles} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Daily Activity (Area Chart - full width) */}
        <Card hover={false} className="lg:col-span-2 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <Card.Title>Productivity Frequency</Card.Title>
              <Card.Description>Daily tasks completed (coding, applying, mock preparation)</Card.Description>
            </div>
            <Activity className="w-5 h-5 text-indigo-500 animate-pulse" />
          </div>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.dailyActivity} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#1e293b' : '#e2e8f0'} />
                <XAxis dataKey="day" stroke={isDark ? '#64748b' : '#94a3b8'} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={isDark ? '#64748b' : '#94a3b8'} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip {...tooltipStyles} />
                <Area type="monotone" dataKey="count" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

      </div>
    </div>
  );
};

export default Analytics;
