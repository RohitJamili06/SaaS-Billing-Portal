import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import Loader from '../components/Loader';
import SubscriptionCard from '../components/SubscriptionCard';
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const Subscriptions = () => {
  const { user } = useAuth();
  const [activePlan, setActivePlan] = useState(user?.company?.subscriptionPlan || 'Starter Plan');
  const [billingCycle, setBillingCycle] = useState('Monthly');
  const [allSubscriptions, setAllSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const fetchSubscriptions = async () => {
    try {
      const { data } = await API.get('/subscriptions');
      setAllSubscriptions(data);
    } catch (error) {
      console.error('Failed to fetch subscriptions log', error);
    }
  };

  const loadData = async () => {
    setLoading(true);
    await fetchSubscriptions();
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    if (user?.company?.subscriptionPlan) {
      setActivePlan(user.company.subscriptionPlan);
    }
  }, [user]);

  const handleUpgradePlan = async (planName) => {
    setActionLoading(true);
    setMsg({ text: '', type: '' });
    try {
      const { data } = await API.post('/subscriptions', {
        companyId: user.companyId,
        planName,
        billingCycle,
      });
      setActivePlan(data.planName);
      setMsg({
        text: `Successfully updated subscription to ${data.planName}! Please refresh or check billing to pay the generated invoice.`,
        type: 'success',
      });
      fetchSubscriptions();
    } catch (error) {
      console.error(error);
      setMsg({
        text: error.response?.data?.message || 'Upgrade request failed.',
        type: 'error',
      });
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loader />;

  const isSuperAdmin = user?.role === 'Super Admin';
  const plans = ['Starter Plan', 'Professional Plan', 'Business Plan', 'Enterprise Plan'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-805 dark:text-white">
          SaaS Tiers & Subscriptions
        </h2>
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
          {isSuperAdmin
            ? 'Monitor organization subscriptions and active subscription lifecycle states.'
            : 'Upgrade, downgrade, or review your active subscription plan package details.'}
        </p>
      </div>

      {msg.text && (
        <div className={`p-4 rounded-xl flex items-center space-x-2.5 text-xs font-semibold ${
          msg.type === 'success'
            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-600'
            : 'bg-rose-500/10 border border-rose-500/20 text-rose-600'
        }`}>
          {msg.type === 'success' ? <FiCheckCircle size={16} /> : <FiAlertCircle size={16} />}
          <span>{msg.text}</span>
        </div>
      )}

      {/* Plans Selection Interface */}
      {!isSuperAdmin && (
        <div className="space-y-6">
          {/* Billing Cycle Switch */}
          <div className="flex justify-center">
            <div className="p-1 rounded-xl bg-slate-100 dark:bg-dark-805 flex items-center space-x-1 border border-slate-205/30 dark:border-dark-800">
              <button
                onClick={() => setBillingCycle('Monthly')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition ${
                  billingCycle === 'Monthly'
                    ? 'bg-white dark:bg-dark-900 text-brand-655 dark:text-brand-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingCycle('Yearly')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition ${
                  billingCycle === 'Yearly'
                    ? 'bg-white dark:bg-dark-900 text-brand-655 dark:text-brand-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                }`}
              >
                Yearly Billing (10 Months Value)
              </button>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((p) => (
              <SubscriptionCard
                key={p}
                plan={p}
                isCurrent={activePlan === p}
                isUpgradeLoading={actionLoading}
                billingCycle={billingCycle}
                onSelectPlan={handleUpgradePlan}
              />
            ))}
          </div>
        </div>
      )}

      {/* Subscription Audit History table */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-805 dark:text-white">
          {isSuperAdmin ? 'All Platform Contracts' : 'Subscription Billing History'}
        </h3>
        <div className="overflow-x-auto rounded-2xl border border-slate-200/50 dark:border-dark-800/40 bg-white dark:bg-dark-900 shadow-sm">
          <table className="min-w-full divide-y divide-slate-100 dark:divide-dark-800">
            <thead className="bg-slate-50/50 dark:bg-dark-950/20">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Plan Name</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Cycle</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Duration</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-dark-800 text-xs text-slate-700 dark:text-slate-300 font-medium">
              {allSubscriptions.length > 0 ? (
                allSubscriptions.map((sub) => (
                  <tr key={sub._id} className="hover:bg-slate-50/50 dark:hover:bg-dark-850/20 transition">
                    <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">
                      {sub.companyId?.companyName || 'Global Platform'}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400">
                        {sub.planName}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                      ₹{sub.amount?.toLocaleString('en-IN')}
                    </td>
                    <td className="px-6 py-4">{sub.billingCycle}</td>
                    <td className="px-6 py-4">
                      {new Date(sub.startDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                      {' - '}
                      {new Date(sub.endDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        sub.status === 'Active'
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : 'bg-slate-550/10 text-slate-500'
                      }`}>
                        {sub.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-slate-400 dark:text-slate-500 font-semibold">
                    No active or past subscription contracts listed.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Subscriptions;
