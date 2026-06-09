import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiBriefcase, FiMapPin, FiAlertCircle } from 'react-icons/fi';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    companyName: '',
    industry: 'Tech & SaaS',
    address: '',
    contactEmail: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await register({
      ...formData,
      contactEmail: formData.contactEmail || formData.email,
    });
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-dark-950 px-4 py-12 transition-colors">
      <div className="w-full max-w-lg p-8 rounded-3xl glass-panel relative shadow-xl space-y-6 bg-white dark:bg-dark-900">
        <div className="text-center">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-brand-600 text-white items-center justify-center font-extrabold text-2xl shadow-md mb-4 brand-glow">
            B
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
            Create an Account
          </h2>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1.5">
            Register your company to access the billing dashboard
          </p>
        </div>

        {error && (
          <div className="flex items-center space-x-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold">
            <FiAlertCircle className="flex-shrink-0" size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest border-b border-slate-100 dark:border-dark-800 pb-2">
            Administrator Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-4 top-3.5 text-slate-400 dark:text-slate-500" size={16} />
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Peter Parker"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-semibold text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Admin Email
              </label>
              <div className="relative">
                <FiMail className="absolute left-4 top-3.5 text-slate-400 dark:text-slate-500" size={16} />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="admin@acme.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-semibold text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-4 top-3.5 text-slate-400 dark:text-slate-500" size={16} />
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-semibold text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <h3 className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest border-b border-slate-100 dark:border-dark-800 pt-2 pb-2">
            Organization Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Company Name
              </label>
              <div className="relative">
                <FiBriefcase className="absolute left-4 top-3.5 text-slate-400 dark:text-slate-500" size={16} />
                <input
                  type="text"
                  name="companyName"
                  required
                  placeholder="Acme Logistics Ltd"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-semibold text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Industry
              </label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="Tech & SaaS">Tech & SaaS</option>
                <option value="Supply Chain">Supply Chain</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Biotech & Health">Biotech & Health</option>
                <option value="Media & Marketing">Media & Marketing</option>
                <option value="Finance & Insurance">Finance & Insurance</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Company Address
            </label>
            <div className="relative">
              <FiMapPin className="absolute left-4 top-3.5 text-slate-400 dark:text-slate-500" size={16} />
              <input
                type="text"
                name="address"
                required
                placeholder="100 Industrial Parkway, Chicago, IL"
                value={formData.address}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-xs font-semibold text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition brand-glow-hover active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Initializing Workspace...' : 'Register Business'}
          </button>
        </form>

        <div className="text-center text-xs font-semibold text-slate-400 dark:text-slate-500">
          <span>Already have an account? </span>
          <Link to="/login" className="text-brand-600 dark:text-brand-400 hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
