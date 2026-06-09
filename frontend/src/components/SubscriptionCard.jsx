import React from 'react';
import { FiCheck } from 'react-icons/fi';

const SubscriptionCard = ({ plan, isCurrent = false, isUpgradeLoading = false, onSelectPlan, billingCycle = 'Monthly' }) => {
  const planDetails = {
    'Starter Plan': {
      price: { Monthly: 499, Yearly: 4990 },
      description: 'Perfect for small growing teams to handle basic billing workflows.',
      features: ['Up to 5 Users', 'Manage Invoices', 'Mock Payments Gateway', 'Email Notifications', 'Basic Analytics'],
    },
    'Professional Plan': {
      price: { Monthly: 999, Yearly: 9990 },
      description: 'Ideal for mid-sized organizations with advanced invoicing requirements.',
      features: ['Up to 25 Users', 'Manage Invoices', 'Advanced Analytics & Trends', 'Custom PDF Downloads', 'Priority Email Support', 'Sub-account Manager Controls'],
    },
    'Business Plan': {
      price: { Monthly: 2499, Yearly: 24990 },
      description: 'Full-featured enterprise dashboard with advanced automation logic.',
      features: ['Up to 100 Users', 'Bulk Invoicing', 'Auto-renewals & Reminders', 'Detailed Billing Trend Audits', '24/7 Phone Support', 'Dedicated Account Executive'],
    },
    'Enterprise Plan': {
      price: { Monthly: 9999, Yearly: 99990 }, // fallback values
      description: 'Custom setups tailored to fit security, API access, and scale requirements.',
      features: ['Unlimited Users', 'Dedicated DB Hosting', 'Stripe Live Gateway Integration', 'SLA 99.99% Guaranteed uptime', 'Custom Integrations & APIs', 'Dedicated Success Team'],
    },
  };

  const details = planDetails[plan] || planDetails['Starter Plan'];
  const price = details.price[billingCycle];

  return (
    <div className={`p-8 rounded-3xl glass-panel relative flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
      isCurrent ? 'border-brand-500/80 dark:border-brand-500/70 border-2 brand-glow bg-white dark:bg-dark-900' : 'bg-white/50 dark:bg-dark-900/40'
    }`}>
      {isCurrent && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-600 text-white text-[9px] font-extrabold tracking-widest uppercase">
          Current Active Plan
        </span>
      )}

      <div>
        <h3 className="text-lg font-bold tracking-tight text-slate-800 dark:text-white mb-2">
          {plan}
        </h3>
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500 leading-relaxed mb-6">
          {details.description}
        </p>

        {/* Pricing tag */}
        <div className="flex items-baseline mb-8">
          <span className="text-3xl font-extrabold text-slate-800 dark:text-white">
            ₹{price.toLocaleString('en-IN')}
          </span>
          <span className="text-xs font-bold text-slate-400 ml-2">
            /{billingCycle === 'Monthly' ? 'mo' : 'yr'}
          </span>
        </div>

        {/* Features Checklist */}
        <ul className="space-y-4 mb-8">
          {details.features.map((feat, idx) => (
            <li key={idx} className="flex items-start text-xs font-semibold text-slate-650 dark:text-slate-400">
              <span className="p-0.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 mr-3 mt-0.5">
                <FiCheck size={12} />
              </span>
              {feat}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => !isCurrent && onSelectPlan(plan)}
        disabled={isCurrent || isUpgradeLoading}
        className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center ${
          isCurrent
            ? 'bg-slate-100 dark:bg-dark-800 text-slate-400 dark:text-slate-600 cursor-default'
            : 'bg-brand-600 hover:bg-brand-700 text-white brand-glow-hover active:scale-95'
        }`}
      >
        {isCurrent ? 'Active Plan' : `Upgrade to ${plan}`}
      </button>
    </div>
  );
};

export default SubscriptionCard;
