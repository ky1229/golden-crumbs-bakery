import { Outlet, useNavigate } from 'react-router-dom';
import SideBar from './SideBar';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = async () => {
    await fetch('/api/admin/logout.php', { method: 'POST', credentials: 'same-origin' });
    navigate('/admin/login');
  };

  return (
    <main className='dashboard-page'>
      <header className='dash-title'>
        <h1>Dashboard</h1>
        <p>Welcome, owner. Here's your bakery today.</p>
      </header>

      <div className='dashboard-layout'>
        <SideBar />
        <div className='dashboard-content'>
          <Outlet />
        </div>
      </div>

      <button onClick={logout} className='btn-logout'>Log out</button>
    </main>
  );
}