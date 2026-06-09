import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import StatisticsCard from '../components/StatisticsCard';
import Loader from '../components/Loader';
import {
  FiBriefcase,
  FiDollarSign,
  FiCreditCard,
  FiFileText,
  FiUsers,
  FiAlertCircle,
  FiDatabase,
  FiClock,
  FiCheckCircle
} from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    totalCompanies: 0,
    totalRevenue: 0,
    activeSubscriptions: 0,
    pendingPayments: 0,
    totalInvoices: 0,
    totalUsers: 0,
  });
  const [recentInvoices, setRecentInvoices] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedSuccess, setSeedSuccess] = useState('');

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch datasets concurrently to avoid waterfall loads
      const promises = [
        API.get('/invoices'),
        API.get('/payments'),
      ];

      if (user.role === 'Super Admin') {
        promises.push(API.get('/companies'));
        promises.push(API.get('/subscriptions'));
        promises.push(API.get('/users'));
      } else {
        promises.push(API.get('/users'));
      }

      const results = await Promise.all(promises);
      const invoices = results[0].data;
      const payments = results[1].data;

      setRecentInvoices(invoices.slice(0, 5));
      setRecentPayments(payments.slice(0, 5));

      const successfulPayments = payments.filter((p) => p.paymentStatus === 'Successful');
      const rev = successfulPayments.reduce((acc, curr) => acc + curr.amountPaid, 0);
      const pendingCount = invoices.filter((i) => i.status === 'Pending').length;

      if (user.role === 'Super Admin') {
        const companies = results[2].data;
        const subs = results[3].data;
        const users = results[4].data;

        setMetrics({
          totalCompanies: companies.length,
          totalRevenue: rev,
          activeSubscriptions: subs.filter((s) => s.status === 'Active').length,
          pendingPayments: pendingCount,
          totalInvoices: invoices.length,
          totalUsers: users.length,
        });
      } else {
        const users = results[2].data;
        setMetrics({
          totalCompanies: 0,
          totalRevenue: rev,
          activeSubscriptions: 0,
          pendingPayments: pendingCount,
          totalInvoices: invoices.length,
          totalUsers: users.length,
        });
      }
    } catch (error) {
      console.error('Failed to load dashboard metrics', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const handleSeedData = async () => {
    setIsSeeding(true);
    setSeedSuccess('');
    try {
      await API.post('/seed');
      setSeedSuccess('Demo database cleared and seeded successfully! Refreshing...');
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error(err);
      alert('Seeding failed.');
    } finally {
      setIsSeeding(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const isSuperAdmin = user?.role === 'Super Admin';

  return (
    <div className="space-y-6">
      {/* Welcome & Seed Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-dark-900 p-6 rounded-3xl border border-slate-200/50 dark:border-dark-800/40">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">
            Hello, {user?.name} 👋
          </h2>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
            {isSuperAdmin
              ? 'Here is an overview of organizations, invoices, and platform activities.'
              : `Welcome to the dashboard for ${user?.company?.companyName || 'your organization'}.`}
          </p>
        </div>

        {/* Demo Seed Controls for Super Admin */}
        {isSuperAdmin && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleSeedData}
              disabled={isSeeding}
              className="inline-flex items-center px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition disabled:opacity-50"
            >
              <FiDatabase className="mr-2" size={14} />
              {isSeeding ? 'Seeding...' : 'Reset & Seed Demo Data'}
            </button>
          </div>
        )}
      </div>

      {seedSuccess && (
        <div className="flex items-center space-x-2.5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
          <FiCheckCircle size={16} />
          <span>{seedSuccess}</span>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {isSuperAdmin ? (
          <>
            <StatisticsCard
              title="Total Companies"
              value={metrics.totalCompanies}
              icon={FiBriefcase}
              color="brand"
              trend={{ value: '+12%', label: 'vs last month', type: 'positive' }}
            />
            <StatisticsCard
              title="Total Revenue"
              value={`₹${metrics.totalRevenue.toLocaleString('en-IN')}`}
              icon={FiDollarSign}
              color="green"
              trend={{ value: '+24%', label: 'vs last month', type: 'positive' }}
            />
            <StatisticsCard
              title="Active Subscriptions"
              value={metrics.activeSubscriptions}
              icon={FiCreditCard}
              color="purple"
            />
            <StatisticsCard
              title="Pending Invoices"
              value={metrics.pendingPayments}
              icon={FiClock}
              color="yellow"
            />
            <StatisticsCard
              title="Total Invoices"
              value={metrics.totalInvoices}
              icon={FiFileText}
              color="brand"
            />
          </>
        ) : (
          <>
            <StatisticsCard
              title="Subscription Plan"
              value={user?.company?.subscriptionPlan || 'Starter Plan'}
              icon={FiCreditCard}
              color="purple"
            />
            <StatisticsCard
              title="Total Paid Bills"
              value={`₹${metrics.totalRevenue.toLocaleString('en-IN')}`}
              icon={FiDollarSign}
              color="green"
            />
            <StatisticsCard
              title="Pending Invoices"
              value={metrics.pendingPayments}
              icon={FiClock}
              color="yellow"
            />
            <StatisticsCard
              title="Team Users"
              value={metrics.totalUsers}
              icon={FiUsers}
              color="brand"
            />
            <StatisticsCard
              title="Total Invoices"
              value={metrics.totalInvoices}
              icon={FiFileText}
              color="brand"
            />
          </>
        )}
      </div>

      {/* Recent Lists Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Invoices list */}
        <div className="p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-dark-805 pb-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
              <FiFileText className="mr-2 text-brand-500" size={16} /> Recent Invoices
            </h3>
            <Link
              to="/invoices"
              className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-dark-800">
            {recentInvoices.length > 0 ? (
              recentInvoices.map((inv) => (
                <div key={inv._id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-805 dark:text-slate-200">
                      {inv.invoiceNumber}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                      Due: {new Date(inv.dueDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900 dark:text-white">
                      ₹{inv.totalAmount?.toLocaleString('en-IN')}
                    </p>
                    <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full mt-1 ${
                      inv.status === 'Paid'
                        ? 'bg-emerald-500/10 text-emerald-500'
                        : inv.status === 'Pending'
                        ? 'bg-amber-500/10 text-amber-500'
                        : 'bg-rose-500/10 text-rose-500'
                    }`}>
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-6 text-center text-slate-400 dark:text-slate-500 font-medium">
                No invoices registered yet.
              </p>
            )}
          </div>
        </div>

        {/* Recent Payments list */}
        <div className="p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-dark-805 pb-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
              <FiDollarSign className="mr-2 text-emerald-500" size={16} /> Recent Payments
            </h3>
            <Link
              to="/payments"
              className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-dark-800">
            {recentPayments.length > 0 ? (
              recentPayments.map((pay) => (
                <div key={pay._id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-805 dark:text-slate-200">
                      {pay.transactionId}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                      {new Date(pay.paymentDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900 dark:text-white">
                      ₹{pay.amountPaid?.toLocaleString('en-IN')}
                    </p>
                    <span className="inline-block text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 mt-1">
                      {pay.paymentStatus}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-6 text-center text-slate-400 dark:text-slate-500 font-medium">
                No transactions completed yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
