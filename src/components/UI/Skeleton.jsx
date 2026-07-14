import React from 'react';

export const Skeleton = ({
  variant = 'text',
  width,
  height,
  className = ''
}) => {
  const baseStyle = "shimmer rounded-lg";
  
  const variants = {
    text: "h-4 w-full",
    title: "h-6 w-3/4",
    avatar: "rounded-full flex-shrink-0",
    rect: "w-full h-32",
    circle: "rounded-full",
  };

  const style = {};
  if (width) style.width = width;
  if (height) style.height = height;

  return (
    <div
      className={`${baseStyle} ${variants[variant]} ${className}`}
      style={style}
    />
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="space-y-6">
      {/* Welcome Card Skeleton */}
      <Skeleton variant="rect" className="h-44 rounded-2xl" />
      
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Skeleton variant="rect" className="h-28 rounded-2xl" />
        <Skeleton variant="rect" className="h-28 rounded-2xl" />
        <Skeleton variant="rect" className="h-28 rounded-2xl" />
        <Skeleton variant="rect" className="h-28 rounded-2xl" />
      </div>

      {/* Main Grid Skeletons */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Skeleton variant="rect" className="lg:col-span-2 h-96 rounded-2xl" />
        <div className="space-y-6">
          <Skeleton variant="rect" className="h-44 rounded-2xl" />
          <Skeleton variant="rect" className="h-48 rounded-2xl" />
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
