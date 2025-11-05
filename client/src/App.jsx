import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import ChoresDashboard from './components/ChoresDashboard';
import ExpenseManager from './components/ExpenseManager';
import ExpensesPage from './components/ExpensesPage';
import ExpenseForm from './components/ExpenseForm';
import RemindersDashboard from './components/RemindersDashboard';
import AddReminderForm from './components/AddReminderForm';

export default function App() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  // Check authentication status on mount and when localStorage changes
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    } else {
      setIsAuthenticated(false);
      setUser(null);
    }
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={!isAuthenticated ? <Auth /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/dashboard" 
          element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />} 
        />
        <Route 
          path="/chores" 
          element={isAuthenticated ? <ChoresDashboard /> : <Navigate to="/" />} 
        />
        <Route 
          path="/expenses" 
          element={isAuthenticated ? <ExpensesPage /> : <Navigate to="/" />} 
        />
        <Route 
          path="/expenses/add" 
          element={isAuthenticated ? <ExpenseForm /> : <Navigate to="/" />} 
        />
        <Route 
          path="/reminders" 
          element={isAuthenticated ? <RemindersDashboard /> : <Navigate to="/" />} 
        />
        <Route 
          path="/reminders/add" 
          element={isAuthenticated ? <AddReminderForm /> : <Navigate to="/" />} 
        />
      </Routes>
    </Router>
  );
}