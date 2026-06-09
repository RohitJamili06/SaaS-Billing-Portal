import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import { FiTrendingUp, FiPieChart, FiBarChart2 } from 'react-icons/fi';

// Register Chart.js models
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Analytics = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState([]);
  const [payments, setPayments] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);

  const loadData = async () => {
    setLoading(true);
    try {
      const promises = [API.get('/invoices'), API.get('/payments')];
      if (user.role === 'Super Admin') {
        promises.push(API.get('/subscriptions'));
      }
      const results = await Promise.all(promises);
      setInvoices(results[0].data);
      setPayments(results[1].data);
      if (user.role === 'Super Admin') {
        setSubscriptions(results[2].data);
      }
    } catch (error) {
      console.error('Failed to load chart analytics data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  if (loading) return <Loader />;

  // 1. PROCESS MONTHLY REVENUE (Line & Bar charts)
  const monthlyRevenueMap = {};
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  // Set default initial values for mock completeness
  months.forEach(m => { monthlyRevenueMap[m] = 0; });

  payments.forEach((pay) => {
    if (pay.paymentStatus === 'Successful') {
      const date = new Date(pay.paymentDate);
      const mLabel = months[date.getMonth()];
      monthlyRevenueMap[mLabel] = (monthlyRevenueMap[mLabel] || 0) + pay.amountPaid;
    }
  });

  const revenueChartData = {
    labels: months,
    datasets: [
      {
        label: 'Gross Paid Revenue (INR)',
        data: months.map(m => monthlyRevenueMap[m]),
        borderColor: '#5a55f2',
        backgroundColor: 'rgba(90, 85, 242, 0.15)',
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#483fe0',
      },
    ],
  };

  // 2. PROCESS INVOICE STATUS COHORTS (Doughnut Chart)
  const invoiceStatuses = { Paid: 0, Pending: 0, Overdue: 0, Cancelled: 0 };
  invoices.forEach((inv) => {
    if (invoiceStatuses[inv.status] !== undefined) {
      invoiceStatuses[inv.status]++;
    }
  });

  const invoiceDoughnutData = {
    labels: Object.keys(invoiceStatuses),
    datasets: [
      {
        data: Object.values(invoiceStatuses),
        backgroundColor: ['#10b981', '#f59e0b', '#ef4444', '#6b7280'],
        borderWidth: 0,
      },
    ],
  };

  // 3. PROCESS PLAN DISTRIBUTION (Pie Chart, mainly useful for Super Admin)
  const planDistribution = { 'Starter Plan': 0, 'Professional Plan': 0, 'Business Plan': 0, 'Enterprise Plan': 0 };
  if (user.role === 'Super Admin') {
    subscriptions.forEach((sub) => {
      if (sub.status === 'Active' && planDistribution[sub.planName] !== undefined) {
        planDistribution[sub.planName]++;
      }
    });
  } else {
    // Single company distribution (100% current plan)
    const activePlan = user.company?.subscriptionPlan || 'Starter Plan';
    if (planDistribution[activePlan] !== undefined) {
      planDistribution[activePlan] = 1;
    }
  }

  const planPieData = {
    labels: Object.keys(planDistribution),
    datasets: [
      {
        data: Object.values(planDistribution),
        backgroundColor: ['#38bdf8', '#0ea5e9', '#6366f1', '#4f46e5'],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          font: { family: 'Outfit', size: 11, weight: '500' },
          color: '#888',
        },
      },
    },
    scales: {
      y: {
        grid: { color: 'rgba(128,128,128,0.08)' },
        ticks: { color: '#888', font: { family: 'Outfit', size: 10 } },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#888', font: { family: 'Outfit', size: 10 } },
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-805 dark:text-white">
          Financial Reports & Analytics
        </h2>
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
          Visual metrics representing platform sales, subscriptions distribution, and invoice collection cycles.
        </p>
      </div>

      {/* Line Chart row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
            <FiTrendingUp className="mr-2 text-brand-500" size={16} /> Revenue Growth Trend
          </h3>
          <div className="h-72">
            <Line data={revenueChartData} options={options} />
          </div>
        </div>

        <div className="p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-805 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
            <FiPieChart className="mr-2 text-emerald-500" size={16} /> Invoice Status Cohort
          </h3>
          <div className="h-72 flex items-center justify-center">
            <Doughnut
              data={invoiceDoughnutData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                    labels: { color: '#888', font: { family: 'Outfit', size: 10, weight: '550' } },
                  },
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Bar and Plan distribution Pie Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-805 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
            <FiBarChart2 className="mr-2 text-brand-500" size={16} /> Monthly Revenue Comparison
          </h3>
          <div className="h-72">
            <Bar data={revenueChartData} options={options} />
          </div>
        </div>

        <div className="p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-805 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
            <FiPieChart className="mr-2 text-violet-500" size={16} /> Active Plan Distribution
          </h3>
          <div className="h-72 flex items-center justify-center">
            <Pie
              data={planPieData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom',
                    labels: { color: '#888', font: { family: 'Outfit', size: 10, weight: '550' } },
                  },
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
