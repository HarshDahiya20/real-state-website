import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PropertiesList from './pages/PropertiesList';
import PropertyForm from './pages/PropertyForm';
import InquiriesList from './pages/InquiriesList';
import TestimonialsList from './pages/TestimonialsList';

// Secure Route Guard
function RouteGuard({ children }) {
  const isAuth = localStorage.getItem('kasturiAdminAuth') === 'authenticated';
  return isAuth ? children : <Navigate to="/login" replace />;
}

// Shell Layout
function DashboardLayout() {
  return (
    <div className="flex bg-[#090d16] min-h-screen text-slate-100">
      <Sidebar />
      <main className="flex-1 p-8 md:p-12 overflow-y-auto max-h-screen">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/properties" element={<PropertiesList />} />
          <Route path="/properties/add" element={<PropertyForm />} />
          <Route path="/properties/edit/:id" element={<PropertyForm />} />
          <Route path="/inquiries" element={<InquiriesList />} />
          <Route path="/testimonials" element={<TestimonialsList />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route 
          path="/*" 
          element={
            <RouteGuard>
              <DashboardLayout />
            </RouteGuard>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
