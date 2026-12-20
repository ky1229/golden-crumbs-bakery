import { Routes, Route, Navigate } from 'react-router-dom';
import Placeholder from './admin/Placeholder';
import Overview from './admin/Overview';
import Site from './Site';
import AdminLogin from './admin/AdminLogin';
import RequireAdmin from './admin/RequireAdmin';
import Dashboard from './admin/Dashboard';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Site />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
      <Route
        path="/admin/dahboard"
        element={
          <RequireAdmin>
            <Dashboard />
          </RequireAdmin>
        }>

        <Route index  element={<Overview />} />
        <Route path="orders" elements={<Placeholder title="Orders"/>} />
        <Route path="recipes" elements={<Placeholder title="Recipes"/>} />
        <Route path="products-pricing" elements={<Placeholder title="Products & Pricing"/>} />
        <Route path="inventory" elements={<Placeholder title="Inventory"/>} />
        <Route path="calendar" elements={<Placeholder title="Calendar"/>} />

      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}