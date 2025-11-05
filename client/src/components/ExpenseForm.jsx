import React, { useState } from 'react';
import { ArrowLeft, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ExpenseForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    paidBy: '',
    amount: '0.00',
    category: '',
    date: '05-11-2025',
    splitBetween: []
  });

  const roommates = [
    'John Doe',
    'Sarah Smith',
    'Mike Johnson',
    'Emma Wilson'
  ];

  const handleCheckboxChange = (name) => {
    setFormData(prev => ({
      ...prev,
      splitBetween: prev.splitBetween.includes(name)
        ? prev.splitBetween.filter(n => n !== name)
        : [...prev.splitBetween, name]
    }));
  };

  const handleSelectAll = () => {
    setFormData(prev => ({
      ...prev,
      splitBetween: roommates
    }));
  };

  const handleClear = () => {
    setFormData(prev => ({
      ...prev,
      splitBetween: []
    }));
  };

  const handleSubmit = () => {
    console.log('Expense submitted:', formData);
    alert('Expense added successfully!');
    navigate('/expenses');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
            <Users className="w-6 h-6 text-white" />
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
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/expenses')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Expenses</span>
        </button>

        {/* Form Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-1">Add New Expense</h2>
            <p className="text-sm text-gray-500">Record a new shared expense for your roommates</p>
          </div>

          <div className="space-y-6">
            {/* Paid By */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Paid By
              </label>
              <select
                value={formData.paidBy}
                onChange={(e) => setFormData({ ...formData, paidBy: e.target.value })}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select who paid</option>
                {roommates.map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount (₹)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select category</option>
                <option value="groceries">Groceries</option>
                <option value="utilities">Utilities</option>
                <option value="rent">Rent</option>
                <option value="entertainment">Entertainment</option>
                <option value="household">Household Items</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Split Between */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Users className="w-4 h-4" />
                  Split Between
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleSelectAll}
                    className="text-xs text-gray-600 hover:text-gray-900 font-medium"
                  >
                    Select All
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="text-xs text-gray-600 hover:text-gray-900 font-medium"
                  >
                    Clear
                  </button>
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
                {roommates.map(name => (
                  <label
                    key={name}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={formData.splitBetween.includes(name)}
                      onChange={() => handleCheckboxChange(name)}
                      className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-gray-900">
                      {name}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full py-3 bg-green-400 hover:bg-green-500 text-white font-medium rounded-lg transition"
            >
              Add Expense
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}