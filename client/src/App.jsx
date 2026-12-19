import { Routes, Route } from 'react-router-dom';
import Site from './Site';
import AdminLogin from './admin/AdminLogin';
import RequireAdmin from './admin/RequireAdmin';
import Dashboard from './admin/dashboard';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Site />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <Dashboard />
          </RequireAdmin>
        }
      />
    </Routes>
  );
}