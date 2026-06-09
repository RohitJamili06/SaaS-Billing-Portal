import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEye, FiCreditCard, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const InvoiceTable = ({ invoices, onStatusUpdate, showPayButton = false, onPayClick }) => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortField, setSortField] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
    setCurrentPage(1);
  };

  // Filter & Search Invoices
  const filteredInvoices = invoices.filter((inv) => {
    const invNo = inv.invoiceNumber || '';
    const compName = inv.companyId?.companyName || '';
    const matchSearch =
      invNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      compName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === '' || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // Sort Invoices
  const sortedInvoices = [...filteredInvoices].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (sortField === 'companyId.companyName') {
      valA = a.companyId?.companyName || '';
      valB = b.companyId?.companyName || '';
    }

    if (typeof valA === 'string') {
      return sortOrder === 'asc'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    } else {
      // number or date
      if (sortField === 'dueDate' || sortField === 'createdAt') {
        valA = new Date(valA).getTime();
        valB = new Date(valB).getTime();
      }
      return sortOrder === 'asc' ? valA - valB : valB - valA;
    }
  });

  // Pagination
  const totalItems = sortedInvoices.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedInvoices.slice(indexOfFirstItem, indexOfLastItem);

  const getStatusBadge = (status) => {
    const badges = {
      Paid: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
      Pending: 'bg-amber-500/10 text-amber-500 border border-amber-500/20',
      Overdue: 'bg-rose-500/10 text-rose-500 border border-rose-500/20',
      Cancelled: 'bg-slate-500/10 text-slate-500 border border-slate-500/20',
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badges[status] || badges.Pending}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="w-full space-y-4">
      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white/50 dark:bg-dark-900/50 p-4 rounded-2xl border border-slate-200/50 dark:border-dark-800/40 backdrop-blur-sm">
        <input
          type="text"
          placeholder="Search by invoice number or company..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-medium focus:ring-2 focus:ring-brand-500 outline-none text-slate-800 dark:text-slate-100 placeholder-slate-400"
        />
        <div className="flex items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-semibold focus:ring-2 focus:ring-brand-500 outline-none text-slate-700 dark:text-slate-200"
          >
            <option value="">All Statuses</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Overdue">Overdue</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Grid container */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/50 dark:border-dark-800/40 bg-white dark:bg-dark-900 shadow-sm">
        <table className="min-w-full divide-y divide-slate-100 dark:divide-dark-805">
          <thead className="bg-slate-50/50 dark:bg-dark-950/20">
            <tr>
              <th
                onClick={() => handleSort('invoiceNumber')}
                className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-655"
              >
                <div className="flex items-center space-x-1">
                  <span>Invoice #</span>
                  {sortField === 'invoiceNumber' && (sortOrder === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
                </div>
              </th>
              <th
                onClick={() => handleSort('companyId.companyName')}
                className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-655"
              >
                <div className="flex items-center space-x-1">
                  <span>Organization</span>
                  {sortField === 'companyId.companyName' && (sortOrder === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
                </div>
              </th>
              <th
                onClick={() => handleSort('totalAmount')}
                className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-655"
              >
                <div className="flex items-center space-x-1">
                  <span>Amount (INR)</span>
                  {sortField === 'totalAmount' && (sortOrder === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
                </div>
              </th>
              <th
                onClick={() => handleSort('dueDate')}
                className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-655"
              >
                <div className="flex items-center space-x-1">
                  <span>Due Date</span>
                  {sortField === 'dueDate' && (sortOrder === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-dark-800 text-xs text-slate-700 dark:text-slate-300 font-medium">
            {currentItems.length > 0 ? (
              currentItems.map((inv) => (
                <tr key={inv._id} className="hover:bg-slate-50/50 dark:hover:bg-dark-850/20 transition">
                  <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-205">
                    {inv.invoiceNumber}
                  </td>
                  <td className="px-6 py-4">
                    {inv.companyId?.companyName || 'Global / SuperAdmin'}
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                    ₹{inv.totalAmount?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4">
                    {new Date(inv.dueDate).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(inv.status)}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link
                      to={`/invoices/${inv._id}`}
                      className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-dark-800 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/10 transition"
                      title="View Invoice Detail"
                    >
                      <FiEye size={14} className="mr-1" /> View
                    </Link>

                    {showPayButton && inv.status !== 'Paid' && inv.status !== 'Cancelled' && (
                      <button
                        onClick={() => onPayClick && onPayClick(inv)}
                        className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-brand-600 text-white hover:bg-brand-700 font-bold transition brand-glow-hover"
                      >
                        <FiCreditCard size={14} className="mr-1" /> Pay
                      </button>
                    )}

                    {['Super Admin', 'Admin'].includes(user?.role) && inv.status === 'Pending' && onStatusUpdate && (
                      <button
                        onClick={() => onStatusUpdate(inv._id, 'Paid')}
                        className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 font-bold transition"
                      >
                        Mark Paid
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-12 text-slate-400 dark:text-slate-500 font-medium">
                  No invoices found matching criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-800/40 rounded-2xl">
          <div className="text-xs text-slate-500">
            Showing <span className="font-bold">{indexOfFirstItem + 1}</span> to{' '}
            <span className="font-bold">{Math.min(indexOfLastItem, totalItems)}</span> of{' '}
            <span className="font-bold">{totalItems}</span> entries
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-dark-800 text-slate-650 dark:text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-200 dark:hover:bg-dark-700 transition"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-dark-800 text-slate-650 dark:text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-200 dark:hover:bg-dark-700 transition"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceTable;
