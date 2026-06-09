import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Loader from '../components/Loader';
import { FiCreditCard, FiCheckCircle, FiAlertCircle, FiArrowRight, FiFileText } from 'react-icons/fi';

const Billing = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [paymentStatus, setPaymentStatus] = useState('Successful');
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const fetchInvoices = async () => {
    try {
      const { data } = await API.get('/invoices');
      // only pending/overdue invoices
      const unpaid = data.filter((inv) => inv.status === 'Pending' || inv.status === 'Overdue');
      setInvoices(unpaid);
    } catch (error) {
      console.error('Error fetching invoices', error);
    }
  };

  const loadData = async () => {
    setLoading(true);
    await fetchInvoices();
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (!selectedInvoice) return;

    setProcessing(true);
    setMessage({ text: '', type: '' });

    try {
      const { data } = await API.post('/payments', {
        invoiceId: selectedInvoice._id,
        paymentMethod,
        paymentStatus,
      });

      if (data.paymentStatus === 'Successful') {
        setMessage({
          text: `Payment of ₹${selectedInvoice.totalAmount} was successful! Invoice ${selectedInvoice.invoiceNumber} marked as Paid.`,
          type: 'success',
        });
        setSelectedInvoice(null);
        fetchInvoices();
      } else {
        setMessage({
          text: `Transaction simulated with status: ${data.paymentStatus}. Transaction ID: ${data.transactionId}.`,
          type: 'error',
        });
      }
    } catch (err) {
      console.error(err);
      setMessage({
        text: err.response?.data?.message || 'Transaction failed.',
        type: 'error',
      });
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-805 dark:text-white">
          Billing & Payments Checkout
        </h2>
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
          Pay your active subscription invoices using simulated payment portals.
        </p>
      </div>

      {message.text && (
        <div className={`p-4 rounded-xl flex items-center space-x-2.5 text-xs font-semibold ${
          message.type === 'success'
            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-600'
            : 'bg-rose-500/10 border border-rose-500/20 text-rose-600'
        }`}>
          {message.type === 'success' ? <FiCheckCircle size={16} /> : <FiAlertCircle size={16} />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Main Grid Checkout Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Unpaid Invoices column */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white">
            Unpaid Invoices ({invoices.length})
          </h3>
          <div className="space-y-3">
            {invoices.length > 0 ? (
              invoices.map((inv) => (
                <div
                  key={inv._id}
                  onClick={() => setSelectedInvoice(inv)}
                  className={`p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between ${
                    selectedInvoice?._id === inv._id
                      ? 'border-brand-500 dark:border-brand-500 bg-brand-50/20 dark:bg-brand-950/10'
                      : 'border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 hover:bg-slate-50 dark:hover:bg-dark-850/50'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <FiFileText className="text-slate-400" size={14} />
                      <span className="text-xs font-bold text-slate-805 dark:text-white">
                        {inv.invoiceNumber}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold block">
                      Due: {new Date(inv.dueDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="text-right flex items-center space-x-3">
                    <div>
                      <span className="text-xs font-extrabold text-slate-850 dark:text-white block">
                        ₹{inv.totalAmount?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
                        inv.status === 'Overdue' ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {inv.status}
                      </span>
                    </div>
                    <FiArrowRight className="text-slate-400" size={14} />
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center border border-slate-205 dark:border-dark-800 rounded-2xl bg-white dark:bg-dark-900 text-slate-400 font-semibold text-xs">
                No outstanding invoices found. All bills are fully settled!
              </div>
            )}
          </div>
        </div>

        {/* Checkout detail form column */}
        <div className="lg:col-span-7">
          <div className="p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-800/40 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
              <FiCreditCard className="mr-2 text-brand-500" size={16} /> Simulated Payment Gateway
            </h3>

            {selectedInvoice ? (
              <form onSubmit={handleCheckoutSubmit} className="space-y-6 text-xs font-semibold">
                {/* Checkout pricing breakdown */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-dark-950/50 border border-slate-105 dark:border-dark-850 space-y-2.5">
                  <div className="flex justify-between text-slate-500">
                    <span>Base Subscription Amount:</span>
                    <span>₹{selectedInvoice.amount?.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Tax (GST @18%):</span>
                    <span>₹{selectedInvoice.tax?.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="border-t border-slate-200 dark:border-dark-800 my-2 pt-2 flex justify-between text-slate-800 dark:text-white font-extrabold text-sm">
                    <span>Total Amount Payable:</span>
                    <span>₹{selectedInvoice.totalAmount?.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Payment Method</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-202 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-705 dark:text-slate-200 outline-none focus:ring-2 focus:ring-brand-500 font-bold"
                    >
                      <option value="Credit Card">Credit Card (Stripe Mock)</option>
                      <option value="UPI">UPI (GooglePay/PhonePe)</option>
                      <option value="Bank Transfer">Bank NetBanking</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Simulation Status Outcome</label>
                    <select
                      value={paymentStatus}
                      onChange={(e) => setPaymentStatus(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-202 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-705 dark:text-slate-200 outline-none focus:ring-2 focus:ring-brand-500 font-bold"
                    >
                      <option value="Successful">Successful (Confirm Invoice)</option>
                      <option value="Pending">Pending (Invoice Remains Unpaid)</option>
                      <option value="Failed">Failed (Invoice Remains Unpaid)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold transition shadow-md flex items-center justify-center brand-glow-hover"
                >
                  {processing ? 'Processing simulated transaction...' : `Pay Total ₹${selectedInvoice.totalAmount}`}
                </button>
              </form>
            ) : (
              <div className="py-16 text-center text-slate-400 dark:text-slate-500 font-semibold space-y-2">
                <FiCreditCard className="mx-auto block text-slate-300 dark:text-slate-800" size={32} />
                <p>Select an invoice from the pending checklist to proceed to the mock checkout portal.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
