import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Loader from '../components/Loader';
import PaymentTable from '../components/PaymentTable';
import { FiDollarSign } from 'react-icons/fi';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/payments');
      setPayments(data);
    } catch (error) {
      console.error('Failed to fetch payments', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-805 dark:text-white flex items-center">
          Payment Transactions Log
        </h2>
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1 font-sans">
          Historical log of invoice payments, method channels, and gateway transaction IDs.
        </p>
      </div>

      <div className="p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-805/40 shadow-sm">
        <PaymentTable payments={payments} />
      </div>
    </div>
  );
};

export default Payments;
