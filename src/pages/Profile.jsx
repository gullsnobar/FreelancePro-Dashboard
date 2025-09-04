import React, { useState } from 'react';

const ProfilePage = () => {
  const [profile, setProfile] = useState({
    name: 'Alex Rodriguez',
    email: 'alex.rodriguez@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Passionate full-stack developer with 5+ years of experience creating amazing digital experiences.',
    skills: ['React', 'Node.js', 'Python', 'UI/UX Design', 'Mobile Development'],
    hourlyRate: 85
  });

  const handleInputChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Profile Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account information and preferences</p>
      </div>

      {/* Profile Form */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 lg:p-8 rounded-xl border border-red-900/20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Picture */}
          <div className="flex flex-col items-center space-y-4">
            <div className="w-32 h-32 bg-gradient-to-br from-red-600 to-red-800 rounded-full flex items-center justify-center">
              <i className="fas fa-user text-white text-4xl"></i>
            </div>
            <button className="bg-red-900/20 text-red-400 px-4 py-2 rounded-lg hover:bg-red-900/30 transition-colors text-sm">
              Change Photo
            </button>
          </div>

          {/* Form Fields */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 font-medium mb-2 text-sm">Full Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-red-900/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-gray-300 font-medium mb-2 text-sm">Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-red-900/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-gray-300 font-medium mb-2 text-sm">Phone</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-red-900/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-gray-300 font-medium mb-2 text-sm">Location</label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-red-900/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 font-medium mb-2 text-sm">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-gray-800/50 border border-red-900/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-medium mb-2 text-sm">Hourly Rate ($)</label>
              <input
                type="number"
                value={profile.hourlyRate}
                onChange={(e) => handleInputChange('hourlyRate', parseInt(e.target.value))}
                className="w-full px-4 py-3 bg-gray-800/50 border border-red-900/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-gray-300 font-medium mb-2 text-sm">Skills</label>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-red-900/20 text-red-400 rounded-full text-xs border border-red-700/30">
                    {skill}
                  </span>
                ))}
                <button className="px-3 py-1 border-2 border-dashed border-red-600/50 text-red-400 rounded-full text-xs hover:border-red-600 transition-colors">
                  + Add Skill
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-4 pt-6">
              <button className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-3 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 text-sm">
                Save Changes
              </button>
              <button className="bg-gray-700 text-gray-300 px-8 py-3 rounded-lg hover:bg-gray-600 transition-colors text-sm">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;