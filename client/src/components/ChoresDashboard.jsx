import React, { useState } from 'react';
import { ArrowLeft, Plus, Check, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ChoresDashboard() {
  const navigate = useNavigate();
  const [filterUser, setFilterUser] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [chores, setChores] = useState([
    {
      id: 1,
      assignedTo: 'John Doe',
      task: 'Clean kitchen',
      status: 'Pending',
      dueDate: '10/29/2025'
    },
    {
      id: 2,
      assignedTo: 'Sarah Smith',
      task: 'Take out trash',
      status: 'Completed',
      dueDate: '10/28/2025'
    },
    {
      id: 3,
      assignedTo: 'Mike Johnson',
      task: 'Vacuum living room',
      status: 'Pending',
      dueDate: '10/30/2025'
    },
    {
      id: 4,
      assignedTo: 'Emma Wilson',
      task: 'Clean bathroom',
      status: 'Pending',
      dueDate: '10/31/2025'
    }
  ]);

  const users = ['All Users', 'John Doe', 'Sarah Smith', 'Mike Johnson', 'Emma Wilson'];
  const statuses = ['All Status', 'Pending', 'Completed'];

  const pendingCount = chores.filter(c => c.status === 'Pending').length;
  const completedCount = chores.filter(c => c.status === 'Completed').length;
  const totalCount = chores.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleComplete = (id) => {
    setChores(chores.map(chore => 
      chore.id === id ? { ...chore, status: 'Completed' } : chore
    ));
  };

  const handleDelete = (id) => {
    setChores(chores.filter(chore => chore.id !== id));
  };

  const filteredChores = chores.filter(chore => {
    const userMatch = filterUser === 'all' || chore.assignedTo === filterUser;
    const statusMatch = filterStatus === 'all' || chore.status === filterStatus;
    return userMatch && statusMatch;
  });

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
            onClick={() => navigate('/chores/add')}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition"
          >
            <Plus className="w-4 h-4" />
            Assign Chore
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-sm text-gray-600 mb-2">Pending Tasks</div>
            <div className="text-4xl font-bold text-orange-500 mb-1">{pendingCount}</div>
            <div className="text-xs text-gray-500">Tasks to complete</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-sm text-gray-600 mb-2">Completed Tasks</div>
            <div className="text-4xl font-bold text-green-500 mb-1">{completedCount}</div>
            <div className="text-xs text-gray-500">Tasks finished</div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-sm text-gray-600 mb-2">Completion Rate</div>
            <div className="text-4xl font-bold text-purple-600 mb-1">{completionRate}%</div>
            <div className="text-xs text-gray-500">Overall progress</div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Filters</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Filter by User</label>
              <select
                value={filterUser}
                onChange={(e) => setFilterUser(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {users.map((user, idx) => (
                  <option key={idx} value={idx === 0 ? 'all' : user}>
                    {user}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Filter by Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {statuses.map((status, idx) => (
                  <option key={idx} value={idx === 0 ? 'all' : status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Chores Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-base font-semibold text-gray-900">All Chores</h3>
            <p className="text-sm text-gray-500 mt-1">Manage and track household tasks</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Chore ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Assigned To</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Task</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredChores.map((chore) => (
                  <tr key={chore.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm text-gray-900">#{chore.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{chore.assignedTo}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{chore.task}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                        chore.status === 'Completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {chore.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{chore.dueDate}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {chore.status === 'Pending' && (
                          <button
                            onClick={() => handleComplete(chore.id)}
                            className="p-1.5 text-green-600 hover:bg-green-50 rounded transition"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(chore.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}