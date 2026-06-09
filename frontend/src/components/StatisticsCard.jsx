import React from 'react';

const StatisticsCard = ({ title, value, icon: Icon, color = 'brand', trend }) => {
  const colorMap = {
    brand: 'bg-brand-500/10 text-brand-600 dark:text-brand-400',
    green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    yellow: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    red: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
    purple: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  };

  const bgBorderMap = {
    brand: 'border-brand-500/20',
    green: 'border-emerald-500/20',
    yellow: 'border-amber-500/20',
    red: 'border-rose-500/20',
    purple: 'border-violet-500/20',
  };

  return (
    <div className={`p-6 rounded-2xl glass-panel relative overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md border-b-4 ${bgBorderMap[color] || 'border-slate-300'}`}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
            {title}
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            {value}
          </span>
        </div>
        <div className={`p-3 rounded-xl ${colorMap[color] || 'bg-slate-100 text-slate-650'}`}>
          <Icon size={20} />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center space-x-1.5">
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${trend.type === 'positive' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
            {trend.value}
          </span>
          <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
            {trend.label}
          </span>
        </div>
      )}
    </div>
  );
};

export default StatisticsCard;
