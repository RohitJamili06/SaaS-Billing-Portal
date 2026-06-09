import React, { useState } from 'react';
import { FiArrowUp, FiArrowDown } from 'react-icons/fi';

const PaymentTable = ({ payments }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortField, setSortField] = useState('paymentDate');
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

  // Filter & Search Payments
  const filteredPayments = payments.filter((pay) => {
    const txnId = pay.transactionId || '';
    const invNo = pay.invoiceId?.invoiceNumber || '';
    const compName = pay.companyId?.companyName || '';
    const matchSearch =
      txnId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      compName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === '' || pay.paymentStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  // Sort Payments
  const sortedPayments = [...filteredPayments].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (sortField === 'invoiceId.invoiceNumber') {
      valA = a.invoiceId?.invoiceNumber || '';
      valB = b.invoiceId?.invoiceNumber || '';
    } else if (sortField === 'companyId.companyName') {
      valA = a.companyId?.companyName || '';
      valB = b.companyId?.companyName || '';
    }

    if (typeof valA === 'string') {
      return sortOrder === 'asc'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    } else {
      if (sortField === 'paymentDate' || sortField === 'createdAt') {
        valA = new Date(valA).getTime();
        valB = new Date(valB).getTime();
      }
      return sortOrder === 'asc' ? valA - valB : valB - valA;
    }
  });

  // Pagination
  const totalItems = sortedPayments.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedPayments.slice(indexOfFirstItem, indexOfLastItem);

  const getStatusBadge = (status) => {
    const badges = {
      Successful: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
      Pending: 'bg-amber-500/10 text-amber-500 border border-amber-500/20',
      Failed: 'bg-rose-500/10 text-rose-500 border border-rose-500/20',
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badges[status] || badges.Pending}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="w-full space-y-4">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white/50 dark:bg-dark-900/50 p-4 rounded-2xl border border-slate-200/50 dark:border-dark-800/40 backdrop-blur-sm">
        <input
          type="text"
          placeholder="Search by transaction ID, invoice # or company..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-medium focus:ring-2 focus:ring-brand-500 outline-none text-slate-800 dark:text-slate-100 placeholder-slate-400"
        />
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-semibold focus:ring-2 focus:ring-brand-500 outline-none text-slate-700 dark:text-slate-200"
        >
          <option value="">All Statuses</option>
          <option value="Successful">Successful</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>
      </div>

      {/* Grid Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/50 dark:border-dark-800/40 bg-white dark:bg-dark-900 shadow-sm">
        <table className="min-w-full divide-y divide-slate-100 dark:divide-dark-800">
          <thead className="bg-slate-50/50 dark:bg-dark-950/20">
            <tr>
              <th
                onClick={() => handleSort('transactionId')}
                className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-600"
              >
                <div className="flex items-center space-x-1">
                  <span>Transaction ID</span>
                  {sortField === 'transactionId' && (sortOrder === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
                </div>
              </th>
              <th
                onClick={() => handleSort('invoiceId.invoiceNumber')}
                className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-650"
              >
                <div className="flex items-center space-x-1">
                  <span>Invoice #</span>
                  {sortField === 'invoiceId.invoiceNumber' && (sortOrder === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
                </div>
              </th>
              <th
                onClick={() => handleSort('companyId.companyName')}
                className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-650"
              >
                <div className="flex items-center space-x-1">
                  <span>Company</span>
                  {sortField === 'companyId.companyName' && (sortOrder === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
                </div>
              </th>
              <th
                onClick={() => handleSort('amountPaid')}
                className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-650"
              >
                <div className="flex items-center space-x-1">
                  <span>Paid (INR)</span>
                  {sortField === 'amountPaid' && (sortOrder === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
                </div>
              </th>
              <th
                onClick={() => handleSort('paymentDate')}
                className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-slate-650"
              >
                <div className="flex items-center space-x-1">
                  <span>Date</span>
                  {sortField === 'paymentDate' && (sortOrder === 'asc' ? <FiArrowUp size={12} /> : <FiArrowDown size={12} />)}
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                Method
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-dark-800 text-xs text-slate-700 dark:text-slate-300 font-medium">
            {currentItems.length > 0 ? (
              currentItems.map((pay) => (
                <tr key={pay._id} className="hover:bg-slate-50/50 dark:hover:bg-dark-850/20 transition">
                  <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200">
                    {pay.transactionId}
                  </td>
                  <td className="px-6 py-4 font-semibold">
                    {pay.invoiceId?.invoiceNumber || 'Manual / Deleted'}
                  </td>
                  <td className="px-6 py-4">
                    {pay.companyId?.companyName || 'Global'}
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">
                    ₹{pay.amountPaid?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4">
                    {new Date(pay.paymentDate).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="px-6 py-4 text-slate-505">
                    {pay.paymentMethod}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(pay.paymentStatus)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-12 text-slate-400 dark:text-slate-500 font-medium">
                  No payment records found.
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
            <span className="font-bold">{totalItems}</span> payments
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

export default PaymentTable;
