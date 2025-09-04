import React, { useState } from 'react';

const ProjectsPage = ({ data }) => {
  const [filter, setFilter] = useState('all');

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'bg-green-900/20 text-green-400 border-green-700/30';
      case 'in progress': return 'bg-blue-900/20 text-blue-400 border-blue-700/30';
      case 'pending': return 'bg-yellow-900/20 text-yellow-400 border-yellow-700/30';
      default: return 'bg-gray-900/20 text-gray-400 border-gray-700/30';
    }
  };

  const filteredProjects = data.projects.filter(project => {
    if (filter === 'all') return true;
    return project.status.toLowerCase() === filter;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Projects</h1>
          <p className="text-gray-400 mt-1">Manage and track your client projects</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-gray-800 border border-red-900/20 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="in progress">In Progress</option>
            <option value="pending">Pending</option>
          </select>
          <button className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-2 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 flex items-center space-x-2 text-sm">
            <i className="fas fa-plus"></i>
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div key={project.id} className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-red-900/20 hover:border-red-700/40 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{project.name}</h3>
                <p className="text-gray-400 text-sm">{project.client}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Budget</span>
                <span className="text-white font-semibold">${project.budget.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Deadline</span>
                <span className="text-white">{project.deadline}</span>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-400">Progress</span>
                  <span className="text-white">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-red-600 to-red-700 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 mt-6">
              <button className="flex-1 bg-red-900/20 text-red-400 py-2 rounded-lg hover:bg-red-900/30 transition-colors text-sm">
                View Details
              </button>
              <button className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-2 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 text-sm">
                Update
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;