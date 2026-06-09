import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiSettings, FiBell, FiShield, FiSliders, FiCheckCircle } from 'react-icons/fi';

const Settings = () => {
  const { user } = useAuth();
  const [success, setSuccess] = useState('');

  // Settings states
  const [settings, setSettings] = useState({
    emailAlerts: true,
    weeklyReports: false,
    autoRenew: true,
    twoFactor: false,
    publicApiEnabled: false,
  });

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSuccess('Settings configurations saved successfully!');
    setTimeout(() => {
      setSuccess('');
    }, 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-805 dark:text-white">
          System settings
        </h2>
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
          Adjust alerts configurations, default invoice renewals, and API security.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-xl flex items-center space-x-2.5 text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-600">
          <FiCheckCircle size={16} />
          <span>{success}</span>
        </div>
      )}

      {/* Grid boxes */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Core Controls */}
        <div className="md:col-span-8 p-6 rounded-3xl glass-panel bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-805 shadow-sm">
          <form onSubmit={handleSave} className="space-y-6 text-xs font-semibold">
            {/* Notifications */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-100 dark:border-dark-800 flex items-center">
                <FiBell className="mr-2 text-brand-500" size={16} /> Notifications & Alerts
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-white">Email Billing Statements</p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Receive copy of PDF invoice statements on generation.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggle('emailAlerts')}
                    className={`w-10 h-5 rounded-full transition relative flex items-center px-0.5 ${
                      settings.emailAlerts ? 'bg-brand-605' : 'bg-slate-200 dark:bg-dark-800'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-250 ${
                      settings.emailAlerts ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-white">Weekly Analytics Digest</p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Receive summary reports of sales trends and audits.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggle('weeklyReports')}
                    className={`w-10 h-5 rounded-full transition relative flex items-center px-0.5 ${
                      settings.weeklyReports ? 'bg-brand-605' : 'bg-slate-200 dark:bg-dark-800'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-250 ${
                      settings.weeklyReports ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Billing logic */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-dark-800">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white pb-2 flex items-center">
                <FiSliders className="mr-2 text-brand-500" size={16} /> Invoicing Preferences
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-white">Automatic Renewal Charging</p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Authorize automatic charge of registered cards on cycle date.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggle('autoRenew')}
                    className={`w-10 h-5 rounded-full transition relative flex items-center px-0.5 ${
                      settings.autoRenew ? 'bg-brand-605' : 'bg-slate-200 dark:bg-dark-800'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-250 ${
                      settings.autoRenew ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Security */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-dark-800">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white pb-2 flex items-center">
                <FiShield className="mr-2 text-brand-500" size={16} /> Security Settings
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-white">MFA Multi-Factor Gateways</p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Enforce login challenges via SMS or Authenticator devices.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggle('twoFactor')}
                    className={`w-10 h-5 rounded-full transition relative flex items-center px-0.5 ${
                      settings.twoFactor ? 'bg-brand-605' : 'bg-slate-200 dark:bg-dark-800'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-250 ${
                      settings.twoFactor ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-white">Public API Integration credentials</p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Allow webhooks integration or client API keys creation.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggle('publicApiEnabled')}
                    className={`w-10 h-5 rounded-full transition relative flex items-center px-0.5 ${
                      settings.publicApiEnabled ? 'bg-brand-605' : 'bg-slate-200 dark:bg-dark-800'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-250 ${
                      settings.publicApiEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold transition shadow-md hover:brand-glow"
            >
              Save Configurations
            </button>
          </form>
        </div>

        {/* Informative Side Panel */}
        <div className="md:col-span-4 p-6 rounded-3xl glass-panel bg-slate-50/50 dark:bg-dark-900 border border-slate-200/50 dark:border-dark-805 shadow-sm text-xs font-semibold space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200/50 dark:border-dark-800 flex items-center">
            <FiSettings className="mr-2 text-slate-450" size={16} /> Portal Information
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider">System Version</p>
              <p className="font-bold text-slate-805 dark:text-white mt-0.5">v1.2.0-Production</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider">API Endpoint</p>
              <p className="font-bold text-brand-655 dark:text-brand-400 mt-0.5 truncate select-all">http://localhost:5000/api</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider">Current Logged Workspace</p>
              <p className="font-bold text-slate-800 dark:text-white mt-0.5">
                {user?.company?.companyName || 'Global Platform Administration'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
