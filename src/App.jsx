import React, { useState, useEffect } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import OverviewPage from './pages/Overview';
import ProjectsPage from './pages/Projects';
import ProfilePage from './pages/Profile';
import { mockData } from './services/mockData';

// Load Font Awesome
const loadFontAwesome = () => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css';
  document.head.appendChild(link);
};

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    loadFontAwesome();
  }, []);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage data={mockData} />;
      case 'projects':
        return <ProjectsPage data={mockData} />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <OverviewPage data={mockData} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 text-white">
      <div className="flex">
        <Sidebar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          isMobileMenuOpen={isMobileMenuOpen} 
          setIsMobileMenuOpen={setIsMobileMenuOpen} 
        />
        
        <div className="flex-1 lg:ml-64">
          <Header 
            setIsMobileMenuOpen={setIsMobileMenuOpen} 
            notifications={mockData.recentActivities} 
          />
          
          <main className="p-4 lg:p-8">
            {renderCurrentPage()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;