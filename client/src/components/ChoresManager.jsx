import React, { useState } from 'react';
import { CheckSquare, Trash2, Plus } from 'lucide-react';

export default function ChoresManager() {
  const [chores, setChores] = useState([
    { id: 1, task: 'Clean kitchen', assignedTo: 'John', dueDate: '2025-11-06', completed: false },
    { id: 2, task: 'Take out trash', assignedTo: 'Sarah', dueDate: '2025-11-05', completed: true },
    { id: 3, task: 'Vacuum living room', assignedTo: 'Mike', dueDate: '2025-11-07', completed: false },
  ]);

  const [newChore, setNewChore] = useState({
    task: '',
    assignedTo: '',
    dueDate: '',
  });

  const handleAddChore = () => {
    if (!newChore.task || !newChore.assignedTo || !newChore.dueDate) return;
    
    setChores(prev => [...prev, {
      id: Date.now(),
      ...newChore,
      completed: false
    }]);
    
    setNewChore({ task: '', assignedTo: '', dueDate: '' });
  };

  const toggleChore = (id) => {
    setChores(prev => prev.map(chore => 
      chore.id === id ? { ...chore, completed: !chore.completed } : chore
    ));
  };

  const deleteChore = (id) => {
    setChores(prev => prev.filter(chore => chore.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Chores Manager</h1>

        {/* Add New Chore */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Add New Chore</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Task description"
              value={newChore.task}
              onChange={e => setNewChore(prev => ({ ...prev, task: e.target.value }))}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <input
              type="text"
              placeholder="Assigned to"
              value={newChore.assignedTo}
              onChange={e => setNewChore(prev => ({ ...prev, assignedTo: e.target.value }))}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <input
              type="date"
              value={newChore.dueDate}
              onChange={e => setNewChore(prev => ({ ...prev, dueDate: e.target.value }))}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button
            onClick={handleAddChore}
            className="mt-4 flex items-center justify-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Chore
          </button>
        </div>

        {/* Chores List */}
        <div className="bg-white rounded-xl shadow-sm divide-y">
          {chores.map(chore => (
            <div key={chore.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => toggleChore(chore.id)}
                  className={`p-2 rounded-lg ${
                    chore.completed ? 'bg-green-100' : 'bg-gray-100'
                  }`}
                >
                  <CheckSquare className={`w-5 h-5 ${
                    chore.completed ? 'text-green-600' : 'text-gray-400'
                  }`} />
                </button>
                <div>
                  <p className={`font-medium ${
                    chore.completed ? 'text-gray-400 line-through' : 'text-gray-900'
                  }`}>
                    {chore.task}
                  </p>
                  <p className="text-sm text-gray-500">
                    Assigned to {chore.assignedTo} • Due {chore.dueDate}
                  </p>
                </div>
              </div>
              <button
                onClick={() => deleteChore(chore.id)}
                className="p-2 text-gray-400 hover:text-red-500"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}