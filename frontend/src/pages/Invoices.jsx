import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import Loader from '../components/Loader';
import InvoiceTable from '../components/InvoiceTable';
import {
  FiFileText,
  FiPlus,
  FiX,
  FiPrinter,
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiAlertCircle
} from 'react-icons/fi';

const Invoices = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [invoices, setInvoices] = useState([]);
  const [singleInvoice, setSingleInvoice] = useState(null);
  const [companies, setCompanies] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [singleLoading, setSingleLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states for creating invoice
  const [formData, setFormData] = useState({
    companyId: '',
    amount: '',
    taxRate: 18,
    dueDate: '',
  });
  const [formError, setFormError] = useState('');

  const fetchInvoices = async () => {
    try {
      const { data } = await API.get('/invoices');
      setInvoices(data);
    } catch (error) {
      console.error('Error fetching invoices', error);
    }
  };

  const fetchCompanies = async () => {
    if (user.role === 'Super Admin') {
      try {
        const { data } = await API.get('/companies');
        setCompanies(data);
      } catch (error) {
        console.error('Error fetching companies', error);
      }
    }
  };

  const loadListData = async () => {
    setLoading(true);
    await Promise.all([fetchInvoices(), fetchCompanies()]);
    setLoading(false);
  };

  const fetchSingleInvoice = async (invoiceId) => {
    setSingleLoading(true);
    try {
      const { data } = await API.get(`/invoices/${invoiceId}`);
      setSingleInvoice(data);
    } catch (error) {
      console.error('Error loading single invoice', error);
    } finally {
      setSingleLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchSingleInvoice(id);
    } else {
      loadListData();
    }
  }, [id]);

  const handleCreateInvoice = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await API.post('/invoices', {
        companyId: user.role === 'Super Admin' ? formData.companyId : user.companyId,
        amount: formData.amount,
        taxRate: formData.taxRate,
        dueDate: formData.dueDate || undefined,
      });
      setIsModalOpen(false);
      fetchInvoices();
    } catch (error) {
      setFormError(error.response?.data?.message || 'Failed to generate invoice');
    }
  };

  const handleStatusUpdate = async (invoiceId, newStatus) => {
    try {
      await API.put(`/invoices/${invoiceId}`, { status: newStatus });
      if (id) {
        fetchSingleInvoice(id);
      } else {
        fetchInvoices();
      }
    } catch (error) {
      console.error('Failed to update status', error);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const isManagerOrAdmin = ['Super Admin', 'Admin'].includes(user?.role);
  const isSuperAdmin = user?.role === 'Super Admin';

  // --- RENDER SINGLE INVOICE DETAIL SHEET ---
  if (id) {
    if (singleLoading) return <Loader />;
    if (!singleInvoice) {
      return (
        <div className="space-y-4">
          <Link to="/invoices" className="inline-flex items-center text-xs font-semibold text-brand-655 hover:underline">
            <FiArrowLeft className="mr-1" size={14} /> Back to Invoices
          </Link>
          <div className="p-6 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-2xl text-xs font-semibold">
            Invoice not found or unauthorized view.
          </div>
        </div>
      );
    }

    const dueDateObj = new Date(singleInvoice.dueDate);
    const createdAtObj = new Date(singleInvoice.createdAt);

    return (
      <div className="space-y-6 print:m-0 print:p-0">
        {/* Detail Controls (Hidden on print) */}
        <div className="flex items-center justify-between border-b border-slate-205 dark:border-dark-800 pb-4 print:hidden">
          <Link
            to="/invoices"
            className="inline-flex items-center px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-dark-805 text-slate-600 dark:text-slate-300 text-xs font-bold transition hover:bg-slate-200"
          >
            <FiArrowLeft className="mr-2" size={14} /> Back to List
          </Link>
          <div className="flex items-center space-x-3">
            {singleInvoice.status === 'Pending' && isManagerOrAdmin && (
              <button
                onClick={() => handleStatusUpdate(singleInvoice._id, 'Paid')}
                className="inline-flex items-center px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm"
              >
                Mark as Paid
              </button>
            )}
            <button
              onClick={handlePrint}
              className="inline-flex items-center px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition shadow-sm"
            >
              <FiPrinter className="mr-2" size={14} /> Print / Save PDF
            </button>
          </div>
        </div>

        {/* Invoice Printable Card */}
        <div className="bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-800 rounded-3xl p-8 md:p-12 shadow-sm font-sans text-xs text-slate-605 max-w-4xl mx-auto print:border-none print:shadow-none">
          {/* Top header */}
          <div className="flex flex-col md:flex-row justify-between gap-6 border-b border-slate-105 dark:border-dark-805 pb-8">
            <div className="space-y-2.5">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-brand-605 flex items-center justify-center text-white font-extrabold text-lg">
                  B
                </div>
                <span className="text-lg font-bold tracking-tight text-slate-805 dark:text-white">
                  BillFlow Pro
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                BillFlow Pro SaaS Inc.<br />
                100 Innovation Way, Suite 400<br />
                Bangalore, KA, 560001
              </p>
            </div>
            <div className="text-left md:text-right space-y-1.5">
              <span className={`inline-block text-[10px] font-extrabold px-3 py-1 rounded-full uppercase mb-2 ${
                singleInvoice.status === 'Paid'
                  ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                  : singleInvoice.status === 'Overdue'
                  ? 'bg-rose-500/10 text-rose-600 border border-rose-500/20'
                  : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
              }`}>
                {singleInvoice.status}
              </span>
              <h3 className="text-xl font-extrabold text-slate-800 dark:text-white leading-none">
                {singleInvoice.invoiceNumber}
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold">
                Date: {createdAtObj.toLocaleDateString('en-IN', { dateStyle: 'long' })}
              </p>
            </div>
          </div>

          {/* Billing Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8 border-b border-slate-105 dark:border-dark-850">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Billed To:</span>
              <p className="text-sm font-bold text-slate-800 dark:text-white">
                {singleInvoice.companyId?.companyName}
              </p>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                {singleInvoice.companyId?.industry} Sector<br />
                {singleInvoice.companyId?.address || 'Global Account'}<br />
                {singleInvoice.companyId?.contactEmail}
              </p>
            </div>
            <div className="space-y-1 text-left md:text-right">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Due Date:</span>
              <p className="text-sm font-bold text-rose-500">
                {dueDateObj.toLocaleDateString('en-IN', { dateStyle: 'long' })}
              </p>
            </div>
          </div>

          {/* Pricing Audit Sheets */}
          <div className="py-8">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-3">Itemized Details:</span>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-medium">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-dark-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="pb-3 w-3/5">Description</th>
                    <th className="pb-3 text-right">Tax Ratio</th>
                    <th className="pb-3 text-right">Amount (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-dark-805 text-slate-700 dark:text-slate-350">
                  <tr>
                    <td className="py-4">
                      <p className="font-bold text-slate-800 dark:text-white">SaaS platform access license</p>
                      <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Recurring subscription period charges</p>
                    </td>
                    <td className="py-4 text-right">18% GST</td>
                    <td className="py-4 text-right font-bold text-slate-850 dark:text-white">
                      ₹{singleInvoice.amount?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Totals Box */}
          <div className="flex justify-end pt-4 border-t border-slate-105 dark:border-dark-850">
            <div className="w-full sm:w-64 space-y-2.5 font-semibold text-slate-500">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="text-slate-800 dark:text-white">₹{singleInvoice.amount?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (GST @18%):</span>
                <span className="text-slate-800 dark:text-white">₹{singleInvoice.tax?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="border-t border-slate-105 dark:border-dark-800 pt-2.5 flex justify-between text-slate-850 dark:text-white font-extrabold text-sm">
                <span>Total Due:</span>
                <span>₹{singleInvoice.totalAmount?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- RENDER INVOICES LOG LIST ---
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-805 dark:text-white">
            Billing Invoices
          </h2>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
            Browse billing histories, check dues status, and generate custom statements.
          </p>
        </div>

        {isManagerOrAdmin && (
          <button
            onClick={() => {
              setFormData({
                companyId: user.role === 'Super Admin' ? '' : user.companyId || '',
                amount: '',
                taxRate: 18,
                dueDate: '',
              });
              setFormError('');
              setIsModalOpen(true);
            }}
            className="inline-flex items-center px-4 py-2.5 rounded-xl bg-brand-605 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition"
          >
            <FiPlus className="mr-2" size={14} /> Generate Invoice
          </button>
        )}
      </div>

      <div className="p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-800/40 shadow-sm">
        <InvoiceTable
          invoices={invoices}
          onStatusUpdate={handleStatusUpdate}
          showPayButton={!isSuperAdmin}
          onPayClick={(inv) => navigate('/billing')}
        />
      </div>

      {/* Modal - Create Invoice */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-905/40 dark:bg-dark-950/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-md bg-white dark:bg-dark-900 border border-slate-202/50 dark:border-dark-800/40 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-dark-800">
              <h3 className="text-sm font-bold text-slate-805 dark:text-white">
                Generate Corporate Invoice
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-800 text-slate-400"
              >
                <FiX size={16} />
              </button>
            </div>

            {formError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-650 text-[11px] font-semibold">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreateInvoice} className="space-y-4 text-xs font-semibold">
              {user.role === 'Super Admin' && (
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Organization</label>
                  <select
                    required
                    value={formData.companyId}
                    onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-202 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-705 dark:text-slate-200 outline-none focus:ring-2 focus:ring-brand-500 font-semibold"
                  >
                    <option value="">Select Company</option>
                    {companies.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.companyName}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Base Amount (INR)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="2499"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-805 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block">GST Rate (%)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    placeholder="18"
                    value={formData.taxRate}
                    onChange={(e) => setFormData({ ...formData, taxRate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-805 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-705 dark:text-slate-200 outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-brand-605 hover:bg-brand-700 text-white font-bold transition shadow-md"
              >
                Generate Statement
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Invoices;
