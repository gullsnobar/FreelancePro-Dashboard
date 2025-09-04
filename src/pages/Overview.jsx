import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import StatCard from '../components/UI/StatCard';

const OverviewPage = ({ data }) => {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon="fas fa-briefcase"
          title="Total Projects"
          value={data.overview.totalProjects}
          color="bg-gradient-to-br from-red-600 to-red-700"
          trend="+12%"
        />
        <StatCard
          icon="fas fa-dollar-sign"
          title="Total Earnings"
          value={`$${data.overview.totalEarnings.toLocaleString()}`}
          color="bg-gradient-to-br from-red-700 to-red-800"
          trend="+8.5%"
        />
        <StatCard
          icon="fas fa-clock"
          title="Tasks Due"
          value={data.overview.tasksDue}
          color="bg-gradient-to-br from-red-800 to-red-900"
        />
        <StatCard
          icon="fas fa-check-circle"
          title="Completed"
          value={data.overview.completedProjects}
          color="bg-gradient-to-br from-red-900 to-black"
          trend="+15%"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Earnings Chart */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-red-900/20">
          <h3 className="text-xl font-bold text-white mb-6">Monthly Earnings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.earningsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #EF4444', 
                  borderRadius: '8px',
                  color: '#fff'
                }} 
              />
              <Bar dataKey="earnings" fill="url(#earningsGradient)" radius={[4, 4, 0, 0]} />
              <defs>
                <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="100%" stopColor="#DC2626" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Task Types Pie Chart */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-red-900/20">
          <h3 className="text-xl font-bold text-white mb-6">Project Types</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.taskTypes}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={40}
              >
                {data.taskTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #EF4444', 
                  borderRadius: '8px',
                  color: '#fff'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {data.taskTypes.map((type, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: type.color }}></div>
                <span className="text-gray-300 text-sm">{type.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-red-900/20">
        <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {data.recentActivities.slice(0, 5).map((activity) => {
            const getActivityIcon = (type) => {
              switch(type) {
                case 'success': return 'fas fa-check-circle';
                case 'warning': return 'fas fa-exclamation-triangle';
                default: return 'fas fa-bell';
              }
            };

            return (
              <div key={activity.id} className="flex items-start space-x-3 p-4 rounded-lg bg-gray-800/50 border border-red-900/10">
                <div className={`p-2 rounded-lg ${
                  activity.type === 'success' ? 'bg-green-900/20 text-green-400' :
                  activity.type === 'warning' ? 'bg-yellow-900/20 text-yellow-400' :
                  'bg-blue-900/20 text-blue-400'
                }`}>
                  <i className={`${getActivityIcon(activity.type)} text-sm`}></i>
                </div>
                <div className="flex-1">
                  <p className="text-gray-300 text-sm">{activity.action}</p>
                  <p className="text-red-400 text-xs mt-1">{activity.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OverviewPage;