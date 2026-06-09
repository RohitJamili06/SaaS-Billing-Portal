import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import { FiPlus, FiEdit2, FiTrash2, FiBriefcase, FiX } from 'react-icons/fi';

const Companies = () => {
  const { user } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('create');
  const [editingCompanyId, setEditingCompanyId] = useState(null);

  const [formData, setFormData] = useState({
    companyName: '',
    industry: 'Tech & SaaS',
    address: '',
    contactEmail: '',
    subscriptionPlan: 'Starter Plan',
    status: 'Active',
  });

  const [formError, setFormError] = useState('');

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/companies');
      setCompanies(data);
    } catch (error) {
      console.error('Error fetching companies', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleOpenCreateModal = () => {
    setModalType('create');
    setFormData({
      companyName: '',
      industry: 'Tech & SaaS',
      address: '',
      contactEmail: '',
      subscriptionPlan: 'Starter Plan',
      status: 'Active',
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (comp) => {
    setModalType('edit');
    setEditingCompanyId(comp._id);
    setFormData({
      companyName: comp.companyName,
      industry: comp.industry,
      address: comp.address,
      contactEmail: comp.contactEmail,
      subscriptionPlan: comp.subscriptionPlan,
      status: comp.status,
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleDeleteCompany = async (id) => {
    if (window.confirm('Delete this company? This will not cascade delete users automatically. Proceed?')) {
      try {
        await API.delete(`/companies/${id}`);
        fetchCompanies();
      } catch (error) {
        console.error(error);
        alert(error.response?.data?.message || 'Failed to delete company');
      }
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    try {
      if (modalType === 'create') {
        await API.post('/companies', formData);
      } else {
        await API.put(`/companies/${editingCompanyId}`, formData);
      }
      setIsModalOpen(false);
      fetchCompanies();
    } catch (error) {
      setFormError(error.response?.data?.message || 'Error processing request');
    }
  };

  const filteredCompanies = companies.filter((c) => {
    const matchSearch =
      c.companyName.toLowerCase().includes(search.toLowerCase()) ||
      c.contactEmail.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === '' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  if (user?.role !== 'Super Admin') {
    return (
      <div className="p-6 bg-rose-500/10 text-rose-600 rounded-2xl border border-rose-500/20 text-xs font-bold">
        Access Denied. Only Super Admins can manage company registry logs.
      </div>
    );
  }

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-805 dark:text-white">
            Company Directory
          </h2>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
            Global register of organizations, industries, plans, and active statuses.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="inline-flex items-center px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition"
        >
          <FiPlus className="mr-2" size={14} /> Add Company
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white/50 dark:bg-dark-900/50 p-4 rounded-2xl border border-slate-200/50 dark:border-dark-800/40 backdrop-blur-sm">
        <input
          type="text"
          placeholder="Search by company name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-semibold text-slate-800 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none placeholder-slate-400"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-bold text-slate-750 dark:text-slate-200 focus:ring-2 focus:ring-brand-500 outline-none"
        >
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Suspended">Suspended</option>
        </select>
      </div>

      {/* Companies List */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200/50 dark:border-dark-800/40 bg-white dark:bg-dark-900 shadow-sm">
        <table className="min-w-full divide-y divide-slate-100 dark:divide-dark-800">
          <thead className="bg-slate-50/50 dark:bg-dark-950/20">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Company Name</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Industry</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Contact Email</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Subscription Plan</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-dark-800 text-xs text-slate-705 dark:text-slate-300 font-medium">
            {filteredCompanies.length > 0 ? (
              filteredCompanies.map((c) => (
                <tr key={c._id} className="hover:bg-slate-50/50 dark:hover:bg-dark-850/20 transition">
                  <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-3">
                    <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-dark-800 text-slate-600 dark:text-slate-350 flex items-center justify-center font-bold">
                      <FiBriefcase size={14} />
                    </div>
                    <span>{c.companyName}</span>
                  </td>
                  <td className="px-6 py-4">{c.industry}</td>
                  <td className="px-6 py-4">{c.contactEmail}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400">
                      {c.subscriptionPlan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      c.status === 'Active'
                        ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                        : c.status === 'Suspended'
                        ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                        : 'bg-slate-500/10 text-slate-500 border border-slate-500/20'
                    }`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEditModal(c)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-dark-800 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition"
                      title="Edit Company"
                    >
                      <FiEdit2 size={13} />
                    </button>
                    <button
                      onClick={() => handleDeleteCompany(c._id)}
                      className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/20 text-red-600 hover:bg-red-100 transition"
                      title="Delete Company"
                    >
                      <FiTrash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-12 text-slate-400 dark:text-slate-500 font-semibold">
                  No companies registered.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal - Create/Edit Company */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-905/40 dark:bg-dark-950/60 backdrop-blur-sm px-4">
          <div className="w-full max-w-md bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-800/40 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-dark-800">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                {modalType === 'create' ? 'Register Company' : 'Modify Company Details'}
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

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-semibold">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Company Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Stark Industries"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-805 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Industry</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Defense"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-805 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Contact Email</label>
                  <input
                    type="email"
                    required
                    placeholder="billing@company.com"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Address</label>
                <input
                  type="text"
                  required
                  placeholder="123 Corporate Blvd"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-850 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Plan Tier</label>
                  <select
                    value={formData.subscriptionPlan}
                    onChange={(e) => setFormData({ ...formData, subscriptionPlan: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-705 dark:text-slate-200 outline-none focus:ring-2 focus:ring-brand-500 font-semibold"
                  >
                    <option value="Starter Plan">Starter Plan</option>
                    <option value="Professional Plan">Professional Plan</option>
                    <option value="Business Plan">Business Plan</option>
                    <option value="Enterprise Plan">Enterprise Plan</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-705 dark:text-slate-200 outline-none focus:ring-2 focus:ring-brand-500 font-semibold"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold transition shadow-md"
              >
                {modalType === 'create' ? 'Create Company' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Companies;
