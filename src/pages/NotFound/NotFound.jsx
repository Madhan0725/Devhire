import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/UI/Button';
import { ArrowLeft, Compass } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 space-y-6">
      <div className="relative">
        <div className="p-5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 rounded-3xl animate-bounce">
          <Compass className="w-12 h-12" />
        </div>
      </div>
      <div className="space-y-2 max-w-sm">
        <h2 className="text-3xl font-extrabold font-display text-slate-900 dark:text-white">Page Not Found</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          The link you followed may be broken, or the page may have been removed. Let's get you back on track.
        </p>
      </div>
      <Link to="/dashboard">
        <Button variant="primary" iconLeft={<ArrowLeft className="w-4 h-4" />}>
          Back to Dashboard
        </Button>
      </Link>
    </div>
  );
};

export default NotFound;
