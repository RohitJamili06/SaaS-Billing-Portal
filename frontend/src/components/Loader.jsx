import React from 'react';

const Loader = ({ fullPage = false }) => {
  const spinner = (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative w-14 h-14">
        {/* Track */}
        <div className="absolute inset-0 rounded-full border-4 border-brand-100 dark:border-dark-800"></div>
        {/* Spinner */}
        <div className="absolute inset-0 rounded-full border-4 border-t-brand-600 dark:border-t-brand-500 animate-spin"></div>
      </div>
      <span className="text-slate-500 dark:text-slate-400 font-medium text-sm tracking-wide animate-pulse">
        Fetching data...
      </span>
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50/70 dark:bg-dark-950/70 backdrop-blur-sm">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12 w-full">
      {spinner}
    </div>
  );
};

export default Loader;
