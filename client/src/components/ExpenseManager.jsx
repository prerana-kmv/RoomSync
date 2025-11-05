import React, { useState } from 'react';
import { DollarSign, Plus, Users } from 'lucide-react';

export default function ExpenseManager() {
  const [expenses, setExpenses] = useState([
    { id: 1, description: 'Groceries', amount: 120.50, paidBy: 'John', date: '2025-11-01', splitWith: ['Sarah', 'Mike'] },
    { id: 2, description: 'Utilities', amount: 89.99, paidBy: 'Sarah', date: '2025-11-03', splitWith: ['John', 'Mike'] },
  ]);

  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    paidBy: '',
    splitWith: [],
    date: new Date().toISOString().split('T')[0]
  });

  const roommates = ['John', 'Sarah', 'Mike']; // This would come from your backend later

  const handleAddExpense = () => {
    if (!newExpense.description || !newExpense.amount || !newExpense.paidBy || !newExpense.splitWith.length) return;

    setExpenses(prev => [...prev, {
      id: Date.now(),
      ...newExpense,
      amount: parseFloat(newExpense.amount)
    }]);

    setNewExpense({
      description: '',
      amount: '',
      paidBy: '',
      splitWith: [],
      date: new Date().toISOString().split('T')[0]
    });
  };

  const calculateShare = (expense) => {
    const totalPeople = expense.splitWith.length + 1; // +1 for paidBy person
    return (expense.amount / totalPeople).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Expense Manager</h1>

        {/* Add New Expense */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Add New Expense</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Description"
              value={newExpense.description}
              onChange={e => setNewExpense(prev => ({ ...prev, description: e.target.value }))}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <input
              type="number"
              placeholder="Amount"
              value={newExpense.amount}
              onChange={e => setNewExpense(prev => ({ ...prev, amount: e.target.value }))}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <select
              value={newExpense.paidBy}
              onChange={e => setNewExpense(prev => ({ ...prev, paidBy: e.target.value }))}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Paid by</option>
              {roommates.map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
            <div className="flex flex-wrap gap-2 p-2 border rounded-lg">
              {roommates
                .filter(name => name !== newExpense.paidBy)
                .map(name => (
                  <label key={name} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newExpense.splitWith.includes(name)}
                      onChange={e => {
                        setNewExpense(prev => ({
                          ...prev,
                          splitWith: e.target.checked
                            ? [...prev.splitWith, name]
                            : prev.splitWith.filter(n => n !== name)
                        }));
                      }}
                      className="rounded text-purple-600"
                    />
                    <span className="text-sm text-gray-700">{name}</span>
                  </label>
              ))}
            </div>
          </div>
          <button
            onClick={handleAddExpense}
            className="flex items-center justify-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Expense
          </button>
        </div>

        {/* Expenses List */}
        <div className="bg-white rounded-xl shadow-sm divide-y">
          {expenses.map(expense => (
            <div key={expense.id} className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <DollarSign className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{expense.description}</p>
                    <p className="text-sm text-gray-500">
                      Paid by {expense.paidBy} • {expense.date}
                    </p>
                  </div>
                </div>
                <p className="text-lg font-semibold text-gray-900">
                  ${expense.amount.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center mt-2 pl-10">
                <Users className="w-4 h-4 text-gray-400 mr-2" />
                <p className="text-sm text-gray-500">
                  Split with {expense.splitWith.join(', ')} • ${calculateShare(expense)} each
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}