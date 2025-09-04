import React, { useState } from 'react';

const Header = ({ setIsMobileMenuOpen, notifications }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="bg-gradient-to-r from-black via-gray-900 to-red-950 border-b border-red-900/20 px-4 py-4">
      <div className="flex items-center justify-between">
        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2 rounded-lg bg-red-900/20 text-red-300 hover:bg-red-900/40 transition-colors"
        >
          <i className="fas fa-bars text-lg"></i>
        </button>

        {/* Search bar */}
        <div className="flex-1 max-w-md mx-4 lg:mx-8">
          <div className="relative">
            <i className="fas fa-search text-gray-400 absolute left-3 top-3 text-sm"></i>
            <input
              type="text"
              placeholder="Search projects, clients..."
              className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-red-900/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg bg-red-900/20 text-red-300 hover:bg-red-900/40 transition-colors relative"
          >
            <i className="fas fa-bell text-lg"></i>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* Notifications dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-gray-900 border border-red-900/20 rounded-lg shadow-2xl z-50">
              <div className="p-4 border-b border-red-900/20">
                <h3 className="text-white font-semibold">Recent Activity</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <div key={notification.id} className="p-4 border-b border-red-900/10 hover:bg-red-900/10 transition-colors">
                    <p className="text-gray-300 text-sm">{notification.action}</p>
                    <p className="text-red-400 text-xs mt-1">{notification.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;