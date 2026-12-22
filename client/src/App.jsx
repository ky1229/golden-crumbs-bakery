import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Placeholder from './admin/Placeholder';
import Overview from './admin/Overview';
import Site from './Site';
import AdminLogin from './admin/AdminLogin';
import RequireAdmin from './admin/RequireAdmin';
import Dashboard from './admin/dashboard';
import './App.css';

function NotFound(){
  const{ pathname } = useLocation();
  return<p style={{padding: '2rem'}}>NO page matches <code>{pathname}</code></p>
}
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Site />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

<Route
  path="/admin/dashboard"
  element={
    <RequireAdmin>
      <Dashboard />
    </RequireAdmin>
  }
>
  <Route index element={<Overview />} />
  <Route path="orders" element={<Placeholder title="Orders" />} />
  <Route path="recipes" element={<Placeholder title="Recipes" />} />
  <Route path="products-pricing" element={<Placeholder title="Products & Pricing" />} />
  <Route path="inventory" element={<Placeholder title="Inventory" />} />
  <Route path="calendar" element={<Placeholder title="Calendar" />} />

  <Route path="customer" element={<Placeholder title="Customer" />} />
  <Route path="finance" element={<Placeholder title="Finance" />} />
  <Route path="pickup" element={<Placeholder title="Pick Up" />} />
  
  <Route path="revenue" element={<Placeholder title="Revenue" />} />
  <Route path="weekly" element={<Placeholder title="Weekly" />} />
  <Route path="monthly" element={<Placeholder title="Monthly" />} />
  <Route path="yearly" element={<Placeholder title="Yearly" />} />

</Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}