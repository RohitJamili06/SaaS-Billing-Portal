import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiArrowRight,
  FiCheck,
  FiSun,
  FiMoon,
  FiLayers,
  FiShield,
  FiFileText,
  FiTrendingUp,
  FiActivity,
  FiDollarSign,
  FiPercent,
  FiPlay,
  FiAlertCircle
} from 'react-icons/fi';

const Landing = () => {
  const { user, login, theme, toggleTheme } = useAuth();
  const navigate = useNavigate();
  const [loadingRole, setLoadingRole] = useState(null);
  const [error, setError] = useState('');

  // State for Pricing Calculator
  const [customers, setCustomers] = useState(50);
  const [isYearly, setIsYearly] = useState(true);

  // Auto-scroll helper
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Pricing calculator values
  const getPlanDetails = (count) => {
    if (count <= 20) {
      return {
        name: 'Starter Plan',
        basePrice: 29,
        features: ['Up to 20 customers', 'Basic invoice generation', 'Single tenant account', 'Email support'],
      };
    } else if (count <= 100) {
      return {
        name: 'Professional Plan',
        basePrice: 99,
        features: ['Up to 100 customers', 'Automated PDF invoicing', 'Custom tax configurations', 'Priority support'],
      };
    } else if (count <= 250) {
      return {
        name: 'Business Plan',
        basePrice: 249,
        features: ['Up to 250 customers', 'Multi-tenant admin panel', 'Role-based authorization', 'API key access'],
      };
    } else {
      return {
        name: 'Enterprise Plan',
        basePrice: 799,
        features: ['Unlimited customers', 'SLA guaranteed uptime', 'Dedicated account manager', 'Custom Stripe/Bank sync'],
      };
    }
  };

  const currentPlan = getPlanDetails(customers);
  const rawPrice = currentPlan.basePrice;
  const calculatedPrice = isYearly ? Math.round(rawPrice * 0.8) : rawPrice; // 20% discount

  // Quick Login Action for Role Simulator
  const handleQuickLogin = async (roleType, email, password) => {
    setLoadingRole(roleType);
    setError('');
    const result = await login(email, password);
    setLoadingRole(null);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(`Failed to authenticate as ${roleType}: ${result.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-950 text-slate-800 dark:text-slate-100 transition-colors duration-200">
      
      {/* 1. Header & Navigation */}
      <header className="sticky top-0 z-50 glass-panel backdrop-blur-lg border-b border-slate-200/40 dark:border-dark-800/30">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white font-extrabold text-xl shadow-md brand-glow">
              B
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              BillFlow <span className="text-brand-500 font-extrabold">Pro</span>
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-bold text-slate-500 dark:text-slate-400">
            <button onClick={() => scrollToSection('features')} className="hover:text-brand-600 dark:hover:text-brand-400 transition cursor-pointer">Features</button>
            <button onClick={() => scrollToSection('simulator')} className="hover:text-brand-600 dark:hover:text-brand-400 transition cursor-pointer">Role Simulator</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-brand-600 dark:hover:text-brand-400 transition cursor-pointer">Pricing Calculator</button>
          </nav>

          {/* CTAs & Theme Toggle */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white/50 dark:bg-dark-900/50 hover:bg-slate-100 dark:hover:bg-dark-800 transition text-slate-500 dark:text-slate-400 cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FiSun size={15} /> : <FiMoon size={15} />}
            </button>

            {user ? (
              <Link
                to="/dashboard"
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition brand-glow-hover flex items-center space-x-1.5"
              >
                <span>Go to Dashboard</span>
                <FiArrowRight size={13} />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-dark-800 hover:bg-slate-100 dark:hover:bg-dark-800 font-bold text-xs text-slate-700 dark:text-slate-300 transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md transition brand-glow-hover"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero section glow meshes */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-500/10 dark:bg-brand-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-40 right-1/4 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl -z-10"></div>

      {/* 2. Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-20 text-center relative">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-[11px] font-extrabold uppercase tracking-wider">
            <FiActivity size={12} className="animate-pulse" />
            <span>Full-Featured SaaS Billing Simulator</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
            The Intelligent Billing Infrastructure for{' '}
            <span className="bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              B2B SaaS
            </span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
            Deploy secure multi-tenant billing, manage corporate tiers, generate tax invoices, and authorize actions across complex organizational structures. Take control with frictionless role sandboxes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={() => scrollToSection('simulator')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-lg transition brand-glow-hover flex items-center justify-center space-x-2 cursor-pointer active:scale-95"
            >
              <FiPlay size={14} />
              <span>Explore Live Role Sandbox</span>
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900/60 hover:bg-slate-100 dark:hover:bg-dark-800 text-slate-700 dark:text-slate-350 font-bold text-xs transition cursor-pointer"
            >
              Calculate Pricing Plan
            </button>
          </div>
        </div>

        {/* Floating Mockup Showcase */}
        <div className="mt-16 max-w-4xl mx-auto relative group">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-600 to-purple-600 opacity-20 blur-xl group-hover:opacity-35 transition duration-1000"></div>
          <div className="relative glass-panel rounded-2xl border border-slate-200 dark:border-dark-800 shadow-2xl p-4 md:p-6 bg-white/90 dark:bg-dark-900/90 animate-float overflow-hidden">
            {/* Window control circles */}
            <div className="flex items-center space-x-1.5 pb-4 border-b border-slate-200/50 dark:border-dark-800/40">
              <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 pl-4 uppercase tracking-widest">
                BillFlow Console Preview (Interactive Demo Mode)
              </div>
            </div>

            {/* Mock Dashboard Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 text-left">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-950/60 border border-slate-100 dark:border-dark-900/80">
                <div className="flex justify-between items-start text-slate-400 dark:text-slate-500">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Total MRR</span>
                  <FiDollarSign size={15} className="text-brand-500" />
                </div>
                <div className="text-xl font-bold text-slate-800 dark:text-white mt-1.5">$118,537.44</div>
                <div className="text-[10px] text-emerald-500 font-bold mt-1.5 flex items-center">
                  <span>+18.4% this month</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-950/60 border border-slate-100 dark:border-dark-900/80">
                <div className="flex justify-between items-start text-slate-400 dark:text-slate-500">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Active Tenants</span>
                  <FiLayers size={15} className="text-indigo-500" />
                </div>
                <div className="text-xl font-bold text-slate-800 dark:text-white mt-1.5">3 Companies</div>
                <div className="text-[10px] text-indigo-500 font-bold mt-1.5">Enterprise Ready</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-950/60 border border-slate-100 dark:border-dark-900/80">
                <div className="flex justify-between items-start text-slate-400 dark:text-slate-500">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Invoices status</span>
                  <FiFileText size={15} className="text-purple-500" />
                </div>
                <div className="text-xl font-bold text-slate-800 dark:text-white mt-1.5">7 Invoices</div>
                <div className="text-[10px] text-amber-500 font-bold mt-1.5">1 Pending Payment</div>
              </div>
            </div>

            {/* Mock Charts and Lists */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-950/60 border border-slate-100 dark:border-dark-900/80 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Subscription Spread</span>
                <div className="space-y-2.5">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
                      <span>Enterprise Plan</span>
                      <span>1 company</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-dark-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-brand-500 h-full rounded-full" style={{ width: '33.3%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
                      <span>Business Plan</span>
                      <span>1 company</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-dark-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full rounded-full" style={{ width: '33.3%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
                      <span>Starter Plan</span>
                      <span>1 company</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-dark-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-purple-500 h-full rounded-full" style={{ width: '33.3%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mock Invoice Items */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-950/60 border border-slate-100 dark:border-dark-900/80 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Recent Activity Log</span>
                <div className="space-y-2.5 text-[11px] font-semibold">
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/20">
                    <span className="text-slate-700 dark:text-slate-300">Stark Industries paid invoice</span>
                    <span className="text-emerald-500 font-bold">$117,988.20</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-200/20">
                    <span className="text-slate-700 dark:text-slate-300">Daily Planet renewal invoice sent</span>
                    <span className="text-amber-500 font-bold">$588.82</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-700 dark:text-slate-300">New Administrator Peter Parker invited</span>
                    <span className="text-brand-500 font-bold">Acme Logistics</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Features Grid Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-200/40 dark:border-dark-800/30">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Designed for Multi-Tenant Scaling
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A comprehensive billing architecture that partitions data dynamically and safeguards actions under fine-grained control keys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-dark-800/40 bg-white/50 dark:bg-dark-900/40 hover:scale-[1.03] transition-all duration-200 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
              <FiLayers size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Multi-Tenant Separation</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Guarantees strict isolation of data. Companies view, configure, and analyze only their respective databases.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-dark-800/40 bg-white/50 dark:bg-dark-900/40 hover:scale-[1.03] transition-all duration-200 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <FiShield size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Role-Based Access</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Ensures clear authority limits. Configure profiles from Super Admin global view to read-only Employee views.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-dark-800/40 bg-white/50 dark:bg-dark-900/40 hover:scale-[1.03] transition-all duration-200 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <FiFileText size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Tax Invoice Engine</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Create structured, compliant invoices dynamically with custom fields, status tracks, and PDF generation options.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-dark-800/40 bg-white/50 dark:bg-dark-900/40 hover:scale-[1.03] transition-all duration-200 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center">
              <FiTrendingUp size={18} />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Unified Analytics</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Analyze monthly recurring revenue (MRR), total invoices, payment rates, plan distributions, and outstanding balances.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Interactive Role Simulator Sandbox */}
      <section id="simulator" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-200/40 dark:border-dark-800/30">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
            <span>Frictionless Sandbox</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Interactive Role Simulator
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Click any role card below to instantly log into the platform with pre-seeded demo accounts. Explore what each perspective sees.
          </p>
        </div>

        {error && (
          <div className="max-w-md mx-auto mb-8 flex items-center space-x-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold">
            <FiAlertCircle className="flex-shrink-0" size={16} />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card: Super Admin */}
          <div className="relative p-6 rounded-2xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold tracking-wider uppercase text-purple-600 dark:text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">Global Control</span>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500">Sarah Connor</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center">
                Super Admin 👑
              </h3>
              <div className="space-y-2 font-semibold text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>View all companies in system</span>
                </div>
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>View global analytics & billing</span>
                </div>
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>Control user roles globally</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => handleQuickLogin('Super Admin', 'superadmin@billflow.com', 'password123')}
              disabled={loadingRole !== null}
              className="mt-6 w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer"
            >
              {loadingRole === 'Super Admin' ? 'Logging in...' : 'Quick Login 🚀'}
            </button>
          </div>

          {/* Card: Company Admin */}
          <div className="relative p-6 rounded-2xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold tracking-wider uppercase text-brand-600 dark:text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-full">Acme Logistics</span>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500">Peter Parker</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Company Admin 🔑
              </h3>
              <div className="space-y-2 font-semibold text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>Manage organizational details</span>
                </div>
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>Invite and manage team users</span>
                </div>
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>Trigger mock payments & upgrade plans</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => handleQuickLogin('Company Admin', 'admin@acme.com', 'password123')}
              disabled={loadingRole !== null}
              className="mt-6 w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer"
            >
              {loadingRole === 'Company Admin' ? 'Logging in...' : 'Quick Login 🚀'}
            </button>
          </div>

          {/* Card: Company Manager */}
          <div className="relative p-6 rounded-2xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">Acme Logistics</span>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500">Ned Leeds</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Company Manager 📊
              </h3>
              <div className="space-y-2 font-semibold text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>View company invoice lists</span>
                </div>
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>Check analytical trends & billing</span>
                </div>
                <div className="flex items-start">
                  <span className="text-rose-500 mr-2 flex-shrink-0 mt-0.5 font-bold">✕</span>
                  <span className="text-slate-400 dark:text-slate-500">No user management or plan modifications</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => handleQuickLogin('Company Manager', 'manager@acme.com', 'password123')}
              disabled={loadingRole !== null}
              className="mt-6 w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer"
            >
              {loadingRole === 'Company Manager' ? 'Logging in...' : 'Quick Login 🚀'}
            </button>
          </div>

          {/* Card: Company Employee */}
          <div className="relative p-6 rounded-2xl border border-slate-200 dark:border-dark-800 bg-white dark:bg-dark-900 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold tracking-wider uppercase text-slate-600 dark:text-slate-400 bg-slate-500/10 px-2 py-0.5 rounded-full">Acme Logistics</span>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500">Gwen Stacy</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Company Employee 👤
              </h3>
              <div className="space-y-2 font-semibold text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>Read company invoice details</span>
                </div>
                <div className="flex items-start">
                  <FiCheck className="text-emerald-500 mr-2 flex-shrink-0 mt-0.5" size={14} />
                  <span>Read active subscription cards</span>
                </div>
                <div className="flex items-start">
                  <span className="text-rose-500 mr-2 flex-shrink-0 mt-0.5 font-bold">✕</span>
                  <span className="text-slate-400 dark:text-slate-500">No analytical dashboard or setting adjustments</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => handleQuickLogin('Company Employee', 'employee@acme.com', 'password123')}
              disabled={loadingRole !== null}
              className="mt-6 w-full py-3 rounded-xl bg-slate-700 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-xs shadow-md transition active:scale-95 cursor-pointer"
            >
              {loadingRole === 'Company Employee' ? 'Logging in...' : 'Quick Login 🚀'}
            </button>
          </div>

        </div>
      </section>

      {/* 5. Dynamic Pricing Calculator Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-200/40 dark:border-dark-800/30">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Dynamic Pricing Estimator
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Slide customer parameters to calculate costs and find which plan recommendation fits your operations perfectly.
          </p>
        </div>

        <div className="max-w-3xl mx-auto glass-panel border border-slate-200 dark:border-dark-800 p-6 md:p-8 rounded-3xl bg-white/60 dark:bg-dark-900/60 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Controls Column */}
          <div className="space-y-6 text-left">
            <div>
              <label className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2">
                Active Organization Accounts: <span className="text-brand-600 dark:text-brand-400 text-sm font-black">{customers}</span>
              </label>
              <input
                type="range"
                min="5"
                max="500"
                step="5"
                value={customers}
                onChange={(e) => setCustomers(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-dark-800 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1.5">
                <span>5 accounts</span>
                <span>100</span>
                <span>250</span>
                <span>500+ accounts</span>
              </div>
            </div>

            {/* Billing Interval Toggle */}
            <div>
              <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-3">
                Billing Cycle
              </span>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setIsYearly(false)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    !isYearly
                      ? 'bg-slate-800 dark:bg-dark-100 text-white dark:text-dark-950 shadow-md'
                      : 'border border-slate-200 dark:border-dark-850 hover:bg-slate-100 dark:hover:bg-dark-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setIsYearly(true)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                    isYearly
                      ? 'bg-brand-600 text-white shadow-md'
                      : 'border border-slate-200 dark:border-dark-850 hover:bg-slate-100 dark:hover:bg-dark-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <span>Annually</span>
                  <span className="bg-brand-950/40 text-brand-200 text-[9px] px-1.5 py-0.5 rounded-full font-black">
                    Save 20%
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* output Recommendation Column */}
          <div className="p-6 rounded-2xl bg-brand-50/50 dark:bg-brand-950/10 border border-brand-100/30 dark:border-brand-950/20 text-left flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  Recommended Tier
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                  {currentPlan.name}
                </h3>
              </div>

              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-black text-slate-900 dark:text-white">${calculatedPrice}</span>
                <span className="text-xs text-slate-400 dark:text-slate-500 font-bold">/ month</span>
              </div>

              {/* Feature checkboxes */}
              <div className="space-y-2 pt-2 border-t border-slate-200/50 dark:border-dark-850/50">
                {currentPlan.features.map((feature, i) => (
                  <div key={i} className="flex items-center text-xs font-semibold text-slate-600 dark:text-slate-400">
                    <FiCheck className="text-brand-500 mr-2 flex-shrink-0" size={14} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Link
                to="/register"
                className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs text-center shadow-md transition active:scale-95 block"
              >
                Choose Plan
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Footer Section */}
      <footer className="border-t border-slate-200/40 dark:border-dark-800/30 py-12 bg-white dark:bg-dark-950/80">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400 dark:text-slate-500 font-semibold">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg bg-brand-600 flex items-center justify-center text-white font-black text-sm">
              B
            </div>
            <span className="text-slate-700 dark:text-slate-350 font-bold">BillFlow Pro</span>
          </div>

          <div className="text-center">
            &copy; 2026 BillFlow Pro SaaS Systems. All rights reserved.
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/login" className="hover:text-brand-600 transition">Console Access</Link>
            <span>&bull;</span>
            <Link to="/register" className="hover:text-brand-600 transition">New Organization</Link>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Landing;
