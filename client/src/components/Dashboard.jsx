import React from 'react';
import { Home, DollarSign, CheckSquare, Bell, Users, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RoomSyncDashboard() {
  const navigate = useNavigate();
  
  const stats = [
    {
      title: 'Total Expenses',
      value: '₹0',
      subtitle: 'This month',
      icon: DollarSign,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      onClick: () => navigate('/expenses')
    },
    {
      title: 'Pending Chores',
      value: '3',
      subtitle: 'Tasks remaining',
      icon: CheckSquare,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      onClick: () => navigate('/chores')
    },
    {
      title: 'Upcoming Alerts',
      value: '2',
      subtitle: 'Reminders set',
      icon: Bell,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      onClick: () => navigate('/reminders')
    },
    {
      title: 'Total Roommates',
      value: '4',
      subtitle: 'Active members',
      icon: Users,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    }
  ];

  const recentExpenses = [
    { name: 'Electricity', person: 'Emma Wilson', amount: '₹160', date: '2025-10-25' },
    { name: 'WiFi', person: 'Mike Johnson', amount: '₹350', date: '2025-10-20' },
    { name: 'Grocery', person: 'Sarah Smith', amount: '₹280', date: '2025-10-15' }
  ];

  const pendingChores = [
    { name: 'Clean kitchen', person: 'John Doe', dueDate: '2025-10-29' },
    { name: 'Vacuum living room', person: 'Mike Johnson', dueDate: '2025-10-30' },
    { name: 'Clean bathroom', person: 'Emma Wilson', dueDate: '2025-10-31' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 p-2 rounded-xl">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">RoomSync</h1>
              <p className="text-sm text-gray-500">Split chores. Share costs. Stay synced.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">Welcome, {JSON.parse(localStorage.getItem('user'))?.fullName || 'User'}</span>
            <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-all">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h2>
          <p className="text-gray-600">Manage your shared expenses, chores, and reminders all in one place</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all"
              onClick={stat.onClick}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-gray-700 font-medium">{stat.title}</span>
                <div className={`${stat.bgColor} p-2 rounded-lg`}>
                  <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.subtitle}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => navigate('/expenses')}
              className="bg-green-600 text-white p-6 rounded-2xl font-semibold text-lg hover:bg-green-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-6 h-6" />
              Add Expense
            </button>
            <button 
              onClick={() => navigate('/chores')}
              className="bg-orange-600 text-white p-6 rounded-2xl font-semibold text-lg hover:bg-orange-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-6 h-6" />
              Assign Chore
            </button>
            <button className="bg-blue-600 text-white p-6 rounded-2xl font-semibold text-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
              <Plus className="w-6 h-6" />
              Add Reminder
            </button>
          </div>
        </div>

        {/* Recent Expenses & Pending Chores */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Expenses */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Recent Expenses</h3>
              <button 
                onClick={() => navigate('/expenses')}
                className="text-sm font-semibold text-gray-700 hover:text-gray-900"
              >
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentExpenses.map((expense, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div>
                    <div className="font-semibold text-gray-900">{expense.name}</div>
                    <div className="text-sm text-gray-500">{expense.person}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">{expense.amount}</div>
                    <div className="text-sm text-gray-500">{expense.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Chores */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Pending Chores</h3>
              <button className="text-sm font-semibold text-gray-700 hover:text-gray-900">View All</button>
            </div>
            <div className="space-y-4">
              {pendingChores.map((chore, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div>
                    <div className="font-semibold text-gray-900">{chore.name}</div>
                    <div className="text-sm text-gray-500">{chore.person}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Due: {chore.dueDate}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}