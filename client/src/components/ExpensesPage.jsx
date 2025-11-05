import React, { useState } from 'react';
import { Home, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ExpensesPage() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([
    { id: 1, paidBy: 'John Doe', category: 'Rent', amount: 450, date: '10/1/2025', categoryColor: 'bg-purple-100 text-purple-700' },
    { id: 2, paidBy: 'Sarah Smith', category: 'Grocery', amount: 280, date: '10/15/2025', categoryColor: 'bg-green-100 text-green-700' },
    { id: 3, paidBy: 'Mike Johnson', category: 'WiFi', amount: 350, date: '10/20/2025', categoryColor: 'bg-blue-100 text-blue-700' },
    { id: 4, paidBy: 'Emma Wilson', category: 'Electricity', amount: 160, date: '10/25/2025', categoryColor: 'bg-yellow-100 text-yellow-700' }
  ]);

  const thisMonthTotal = 0;
  const allTimeTotal = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const handleDelete = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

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
            <span className="text-gray-700">Welcome, Prerana Kiran</span>
            <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-all">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Back Button and Add Expense */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <button 
            onClick={() => navigate('/expenses/add')}
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-all shadow-md flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Expense
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="text-gray-600 font-medium mb-3">This Month Total</div>
            <div className="text-4xl font-bold text-green-600 mb-2">₹{thisMonthTotal}</div>
            <div className="text-sm text-gray-500">0 expenses recorded</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="text-gray-600 font-medium mb-3">All Time Total</div>
            <div className="text-4xl font-bold text-gray-900 mb-2">₹{allTimeTotal}</div>
            <div className="text-sm text-gray-500">{expenses.length} total expenses</div>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900">All Expenses</h2>
            <p className="text-gray-600 text-sm mt-1">Complete history of shared expenses</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Expense ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Paid By</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {expenses.map((expense) => (
                  <tr key={expense.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-900 font-medium">#{expense.id}</td>
                    <td className="px-6 py-4 text-gray-700">{expense.paidBy}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${expense.categoryColor}`}>
                        {expense.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-green-600 font-semibold">₹{expense.amount}</td>
                    <td className="px-6 py-4 text-gray-700">{expense.date}</td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleDelete(expense.id)}
                        className="text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}