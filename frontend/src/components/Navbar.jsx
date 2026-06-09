import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiSun, FiMoon, FiMenu, FiUser, FiLogOut } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout, theme, toggleTheme } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-dark-900/80 backdrop-blur-md border-b border-slate-200/50 dark:border-dark-800/40">
      <div className="flex items-center space-x-3">
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-dark-800 lg:hidden focus:outline-none"
        >
          <FiMenu size={22} />
        </button>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-brand-700 dark:text-brand-400 font-sans">
            BillFlow <span className="text-slate-800 dark:text-white font-medium text-xs bg-slate-100 dark:bg-dark-800 px-2 py-0.5 rounded ml-1">Pro</span>
          </h1>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Theme Toggler */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-slate-100 dark:bg-dark-800 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        {/* User Info Menu */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center space-x-3 p-1.5 pr-3 rounded-xl hover:bg-slate-100 dark:hover:bg-dark-800 transition focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-brand-500 text-white flex items-center justify-center font-bold shadow-sm text-sm">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs font-semibold leading-tight text-slate-800 dark:text-slate-200">
                {user?.name}
              </p>
              <p className="text-[10px] leading-none text-slate-400 dark:text-slate-500 font-medium">
                {user?.role} {user?.company ? `• ${user.company.companyName}` : ''}
              </p>
            </div>
          </button>

          {dropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setDropdownOpen(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-dark-900 border border-slate-200/50 dark:border-dark-800/40 shadow-lg py-1.5 z-20">
                <Link
                  to="/profile"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-dark-800 transition"
                >
                  <FiUser className="mr-2 text-slate-400" size={14} /> My Profile
                </Link>
                <div className="border-t border-slate-100 dark:border-dark-800 my-1"></div>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    logout();
                  }}
                  className="flex w-full items-center px-4 py-2.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition"
                >
                  <FiLogOut className="mr-2" size={14} /> Log Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
