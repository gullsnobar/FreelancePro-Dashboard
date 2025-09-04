const Sidebar = ({ currentPage, setCurrentPage, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: 'fas fa-home' },
    { id: 'projects', label: 'Projects', icon: 'fas fa-briefcase' },
    { id: 'profile', label: 'Profile Settings', icon: 'fas fa-user' }
  ];

  const sidebarClasses = `
    fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-black via-gray-900 to-red-950 
    transform transition-transform duration-300 ease-in-out z-30 border-r border-red-900/20
    ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
    lg:translate-x-0 lg:static lg:z-0
  `;

  return (
    <>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      <div className={sidebarClasses}>
        {/* Logo */}
        <div className="p-6 border-b border-red-900/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-800 rounded-lg flex items-center justify-center">
              <i className="fas fa-briefcase text-white text-lg"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">FreelancePro</h2>
              <p className="text-red-300 text-sm">Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-8 px-4">
          {menuItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-all duration-200
                  ${isActive 
                    ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/25' 
                    : 'text-gray-300 hover:bg-red-900/20 hover:text-white'
                  }
                `}
              >
                <i className={`${item.icon} text-lg`}></i>
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-8 left-4 right-4">
          <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-900/20 hover:text-white transition-all duration-200">
            <i className="fas fa-sign-out-alt text-lg"></i>
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;