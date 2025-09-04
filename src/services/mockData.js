// Mock Data Service
export const mockData = {
  overview: {
    totalProjects: 24,
    totalEarnings: 45750,
    tasksDue: 7,
    completedProjects: 18
  },
  recentActivities: [
    { id: 1, action: "Completed project 'E-commerce Website'", time: "2 hours ago", type: "success" },
    { id: 2, action: "New message from client John Doe", time: "4 hours ago", type: "info" },
    { id: 3, action: "Invoice sent for Mobile App project", time: "1 day ago", type: "warning" },
    { id: 4, action: "Started new project 'Brand Identity'", time: "2 days ago", type: "info" },
    { id: 5, action: "Payment received $2,500", time: "3 days ago", type: "success" }
  ],
  projects: [
    { id: 1, name: "E-commerce Website", client: "TechCorp", status: "Completed", deadline: "2024-09-01", budget: 5000, progress: 100 },
    { id: 2, name: "Mobile App Design", client: "StartupXYZ", status: "In Progress", deadline: "2024-09-15", budget: 3500, progress: 75 },
    { id: 3, name: "Brand Identity", client: "Creative Agency", status: "In Progress", deadline: "2024-09-20", budget: 2800, progress: 45 },
    { id: 4, name: "Dashboard UI", client: "DataFlow Inc", status: "Pending", deadline: "2024-09-25", budget: 4200, progress: 20 },
    { id: 5, name: "Website Redesign", client: "Fashion Brand", status: "In Progress", deadline: "2024-10-01", budget: 3800, progress: 60 },
    { id: 6, name: "Landing Page", client: "SaaS Company", status: "Completed", deadline: "2024-08-28", budget: 1500, progress: 100 }
  ],
  earningsData: [
    { month: 'Jan', earnings: 3200 },
    { month: 'Feb', earnings: 2800 },
    { month: 'Mar', earnings: 4100 },
    { month: 'Apr', earnings: 3600 },
    { month: 'May', earnings: 5200 },
    { month: 'Jun', earnings: 4800 },
    { month: 'Jul', earnings: 6100 },
    { month: 'Aug', earnings: 5500 }
  ],
  taskTypes: [
    { name: 'Web Development', value: 40, color: '#ef4444' },
    { name: 'UI/UX Design', value: 30, color: '#dc2626' },
    { name: 'Mobile Apps', value: 20, color: '#991b1b' },
    { name: 'Consulting', value: 10, color: '#7f1d1d' }
  ]
};