import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DiaryForm from './pages/DiaryForm';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* protected */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/diary/new" element={<DiaryForm />} />
          <Route path="/diary/edit/:id" element={<DiaryForm />} />
        </Route>

        <Route path="*" element={<div className="p-4">404 Not found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
