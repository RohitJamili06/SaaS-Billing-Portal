import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiGrid,
  FiUsers,
  FiBriefcase,
  FiCreditCard,
  FiFileText,
  FiTrendingUp,
  FiUser,
  FiSettings,
  FiX
} from 'react-icons/fi';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user } = useAuth();
  const role = user?.role;

  const getLinks = () => {
    const common = [
      { name: 'Dashboard', path: '/dashboard', icon: FiGrid },
    ];

    const superAdminLinks = [
      { name: 'Companies', path: '/companies', icon: FiBriefcase },
      { name: 'Users', path: '/users', icon: FiUsers },
      { name: 'Subscriptions', path: '/subscriptions', icon: FiCreditCard },
      { name: 'Invoices', path: '/invoices', icon: FiFileText },
      { name: 'Payments', path: '/payments', icon: FiCreditCard },
      { name: 'Analytics', path: '/analytics', icon: FiTrendingUp },
    ];

    const adminLinks = [
      { name: 'Team Users', path: '/users', icon: FiUsers },
      { name: 'Subscriptions', path: '/subscriptions', icon: FiCreditCard },
      { name: 'Invoices', path: '/invoices', icon: FiFileText },
      { name: 'Billing', path: '/billing', icon: FiCreditCard },
      { name: 'Payments', path: '/payments', icon: FiCreditCard },
      { name: 'Analytics', path: '/analytics', icon: FiTrendingUp },
    ];

    const managerLinks = [
      { name: 'Team Invoices', path: '/invoices', icon: FiFileText },
      { name: 'Billing Analytics', path: '/analytics', icon: FiTrendingUp },
    ];

    const employeeLinks = [
      { name: 'My Invoices', path: '/invoices', icon: FiFileText },
      { name: 'My Subscription', path: '/subscriptions', icon: FiCreditCard },
    ];

    let roleSpecific = [];
    if (role === 'Super Admin') roleSpecific = superAdminLinks;
    else if (role === 'Admin') roleSpecific = adminLinks;
    else if (role === 'Manager') roleSpecific = managerLinks;
    else if (role === 'Employee') roleSpecific = employeeLinks;

    const tail = [
      { name: 'Profile', path: '/profile', icon: FiUser },
      { name: 'Settings', path: '/settings', icon: FiSettings },
    ];

    return [...common, ...roleSpecific, ...tail];
  };

  const links = getLinks();

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
        ></div>
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-white dark:bg-dark-900 border-r border-slate-200/50 dark:border-dark-800/40 transition-transform duration-300 lg:translate-x-0 lg:static lg:h-screen ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-dark-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-extrabold text-lg brand-glow">
              B
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-800 dark:text-white">
              BillFlow Pro
            </span>
          </div>
          <button
            onClick={toggleSidebar}
            className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-dark-800 lg:hidden"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Dynamic Route Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => {
                  if (window.innerWidth < 1024) toggleSidebar();
                }}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 text-xs font-semibold rounded-xl transition-all duration-150 ${
                    isActive
                      ? 'bg-brand-50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400 border-l-2 border-brand-600'
                      : 'text-slate-600 dark:text-slate-450 hover:bg-slate-50 dark:hover:bg-dark-850 hover:text-slate-900 dark:hover:text-slate-255'
                  }`
                }
              >
                <Icon className="mr-3" size={16} />
                {link.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Info Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-dark-800 bg-slate-50/50 dark:bg-dark-950/30">
          <div className="flex items-center space-x-3">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400 leading-none mb-1">
                Access Level
              </p>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-350 truncate">
                {role}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
