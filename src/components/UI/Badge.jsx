import React from 'react';

export const Badge = ({
  children,
  variant = 'default',
  className = '',
  statusType
}) => {
  const baseStyle = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-colors duration-200";

  // Pre-configured mappings for job status colors
  const statusColors = {
    wishlist: "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700",
    applied: "bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800/40",
    interview: "bg-amber-50/50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/40",
    assessment: "bg-purple-50/50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800/40",
    offer: "bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40",
    rejected: "bg-rose-50/50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800/40",
  };

  const variants = {
    default: "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700",
    primary: "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800/40",
    success: "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40",
    warning: "bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/40",
    danger: "bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800/40",
    info: "bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400 border-sky-200 dark:border-sky-800/40",
  };

  const resolvedClass = statusType 
    ? (statusColors[statusType.toLowerCase()] || variants.default)
    : (variants[variant] || variants.default);

  return (
    <span className={`${baseStyle} ${resolvedClass} ${className}`}>
      {statusType && (
        <span className={`w-1.5 h-1.5 mr-1.5 rounded-full ${
          statusType.toLowerCase() === 'offer' ? 'bg-emerald-500' :
          statusType.toLowerCase() === 'interview' ? 'bg-amber-500' :
          statusType.toLowerCase() === 'assessment' ? 'bg-purple-500' :
          statusType.toLowerCase() === 'applied' ? 'bg-blue-500' :
          statusType.toLowerCase() === 'rejected' ? 'bg-rose-500' : 'bg-slate-400'
        }`} />
      )}
      {children}
    </span>
  );
};

export default Badge;
