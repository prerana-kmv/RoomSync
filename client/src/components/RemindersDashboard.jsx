import React, { useState } from 'react';
import { ArrowLeft, Plus, Bell, Calendar, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RemindersDashboard() {
  const navigate = useNavigate();
  const [reminders, setReminders] = useState([
    {
      id: 1,
      title: 'Rent payment due',
      date: 'Nov 1, 2025',
      assignedTo: 'John Doe',
      status: 'Past',
      type: 'past'
    },
    {
      id: 2,
      title: 'WiFi bill payment',
      date: 'Nov 5, 2025',
      assignedTo: 'Sarah Smith',
      status: 'Today',
      type: 'today'
    },
    {
      id: 3,
      title: 'Electricity bill due',
      date: 'Nov 10, 2025',
      assignedTo: 'Mike Johnson',
      status: 'Upcoming',
      type: 'upcoming'
    }
  ]);

  const handleDelete = (id) => {
    setReminders(reminders.filter(reminder => reminder.id !== id));
  };

  const todayCount = reminders.filter(r => r.type === 'today').length;
  const upcomingCount = reminders.filter(r => r.type === 'upcoming').length;
  const pastDueCount = reminders.filter(r => r.type === 'past').length;

  const getCardBackground = (type) => {
    if (type === 'today') return 'bg-yellow-50 border-yellow-200';
    if (type === 'past') return 'bg-white border-gray-200';
    return 'bg-white border-gray-200';
  };

  const getIconBackground = (type) => {
    if (type === 'today') return 'bg-yellow-100';
    return 'bg-blue-50';
  };

  const getIconColor = (type) => {
    if (type === 'today') return 'text-yellow-600';
    return 'text-blue-600';
  };

  const getBadgeColor = (type) => {
    if (type === 'today') return 'bg-yellow-500 text-white';
    return 'bg-gray-400 text-white';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">RoomSync</h1>
            <p className="text-xs text-gray-500">Split chores. Share costs. Stay synced.</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Welcome, Prerana Kiran</span>
          <button className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition">
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Dashboard</span>
          </button>
          <button 
            onClick={() => navigate('/reminders/add')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition"
          >
            <Plus className="w-4 h-4" />
            Add Reminder
          </button>
        </div>

        {/* Header Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Upcoming Reminders</h2>
          <p className="text-sm text-gray-500">Stay on top of bills, tasks, and important dates</p>
        </div>

        {/* Reminder Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`${getCardBackground(reminder.type)} border rounded-lg p-6 relative`}
            >
              <button
                onClick={() => handleDelete(reminder.id)}
                className="absolute top-4 right-4 text-red-500 hover:text-red-700 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              
              <div className="flex items-center gap-3 mb-6">
                <div className={`${getIconBackground(reminder.type)} p-2 rounded-full`}>
                  <Bell className={`w-5 h-5 ${getIconColor(reminder.type)}`} />
                </div>
                <span className={`${getBadgeColor(reminder.type)} px-3 py-1 rounded text-xs font-medium`}>
                  {reminder.status}
                </span>
              </div>

              <h3 className="text-base font-medium text-gray-900 mb-4">{reminder.title}</h3>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{reminder.date}</span>
                </div>
                <span>{reminder.assignedTo}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-sm text-gray-600 mb-2">Today's Reminders</div>
            <div className="text-4xl font-bold text-yellow-500">{todayCount}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-sm text-gray-600 mb-2">Upcoming</div>
            <div className="text-4xl font-bold text-blue-500">{upcomingCount}</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-sm text-gray-600 mb-2">Past Due</div>
            <div className="text-4xl font-bold text-gray-500">{pastDueCount}</div>
          </div>
        </div>
      </div>
    </div>
  );
}