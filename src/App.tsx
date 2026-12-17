import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AdminRoute } from './components/AdminRoute';

// Layouts
import { Layout } from './components/Layout';
import { AdminLayout } from './pages/admin/AdminLayout';

// Public Pages
import { Home } from './pages/Home';
import { Login } from './pages/Login';

// Admin Pages
import { ManageAcademyCms } from './pages/admin/ManageAcademyCms';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
          </Route>

          {/* Admin Portal (hidden from public navigation; visit /admin directly) */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/academy" replace />} />
              <Route path="academy" element={<ManageAcademyCms />} />
              <Route path="*" element={<Navigate to="/admin/academy" replace />} />
            </Route>
          </Route>

          {/* Redirect all legacy / unknown routes cleanly to NAX Academy homepage */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
