import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Services from './pages/Services';
import ServiceApplication from './pages/ServiceApplication';
import AISuggestions from './pages/AISuggestions';
import ProtectedRoute from './components/ProtectedRoute';
import ToastContainer from './components/ui/Toast';

export default function App() {
  return (
    <BrowserRouter>
      {/* Global toast notifications rendered at root level */}
      <ToastContainer />

      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected app routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/services"
          element={
            <ProtectedRoute>
              <Services />
            </ProtectedRoute>
          }
        />
        <Route
          path="/services/:slug"
          element={
            <ProtectedRoute>
              <ServiceApplication />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-suggestions"
          element={
            <ProtectedRoute>
              <AISuggestions />
            </ProtectedRoute>
          }
        />

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
