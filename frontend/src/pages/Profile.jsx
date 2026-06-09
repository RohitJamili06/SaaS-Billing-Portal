import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { FiUser, FiMail, FiBriefcase, FiLock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const Profile = () => {
  const { user, token } = useAuth();
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    confirmPassword: '',
  });

  const [message, setMessage] = useState({ text: '', type: '' });
  const [updating, setUpdating] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    if (formData.password && formData.password !== formData.confirmPassword) {
      setMessage({ text: 'Passwords do not match.', type: 'error' });
      return;
    }

    setUpdating(true);
    try {
      const updatePayload = {
        name: formData.name,
        email: formData.email,
      };
      if (formData.password) {
        updatePayload.password = formData.password;
      }

      await API.put(`/users/${user._id}`, updatePayload);
      setMessage({ text: 'Profile updated successfully! Relog to apply changes if needed.', type: 'success' });
    } catch (error) {
      console.error(error);
      setMessage({
        text: error.response?.data?.message || 'Failed to update profile.',
        type: 'error',
      });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-805 dark:text-white">
          My Account Profile
        </h2>
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
          Review credentials, reset passwords, and inspect team permissions.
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

      {/* Grid blocks */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Update Profile Form */}
        <div className="md:col-span-7 p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-805 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white pb-3 border-b border-slate-100 dark:border-dark-800 flex items-center">
              <FiUser className="mr-2 text-brand-500" size={16} /> Edit Profile Info
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-805 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-805 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-dark-800 my-4 pt-4 space-y-4">
              <h4 className="text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest">
                Update Password (Optional)
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block">New Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 uppercase tracking-wider block">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={updating}
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold transition shadow-md active:scale-95 disabled:opacity-50"
            >
              {updating ? 'Saving profiles...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Read-only Organisation / Role Info */}
        <div className="md:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-805 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white pb-3 border-b border-slate-100 dark:border-dark-800 flex items-center">
              <FiBriefcase className="mr-2 text-brand-500" size={16} /> Role & Scope Access
            </h3>

            <div className="space-y-3.5 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Account Role</span>
                <span className="font-bold text-slate-805 dark:text-white bg-slate-100 dark:bg-dark-800 px-2.5 py-1 rounded-lg mt-1 inline-block">
                  {user?.role}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Joined Organization</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300 block mt-1">
                  {user?.company?.companyName || 'Global Platform Administration'}
                </span>
              </div>

              {user?.company && (
                <>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Industry</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 block mt-1">
                      {user.company.industry}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Company Address</span>
                    <span className="font-semibold text-slate-705 dark:text-slate-300 block mt-1 leading-relaxed">
                      {user.company.address}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
