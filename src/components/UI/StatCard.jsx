const StatCard = ({ icon, title, value, color, trend }) => (
  <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-red-900/20 hover:border-red-700/40 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-400 text-sm font-medium">{title}</p>
        <p className="text-2xl lg:text-3xl font-bold text-white mt-2">{value}</p>
        {trend && (
          <div className="flex items-center mt-2">
            <i className="fas fa-trending-up text-green-400 mr-2"></i>
            <span className="text-green-400 text-sm font-medium">{trend}</span>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <i className={`${icon} text-white text-xl lg:text-2xl`}></i>
      </div>
    </div>
  </div>
);

export default StatCard;