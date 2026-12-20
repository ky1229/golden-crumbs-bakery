import { Outlet } from 'react-router-dom';
import SideBar from './SideBar';
import './Dashboard.css';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = async () => {
    await fetch('/api/admin/logout.php', { method: 'POST', credentials: 'same-origin' });
    navigate('/admin/login');
  };

  return (
    <main style={{ padding: '2rem' }}>
      <section>
        
          <header className='dash-title'>
            <div className='dash-title'>
              <h1>Dashboard</h1>
              <p>Welcome, owner. Products, orders, and revenue go here.</p>
            </div>
          </header>
        
        <div className='dashboard-layout' style={{display: 'flex'}}>
          <SideBar />
            <main className="dashboard-content" style={{ flex: 1 }}>
              <Outlet />
            </main>
        </div>
        
        <div>
          <h2>Bakery Operations</h2>
          **sidebar with orders, recipes, products & pricing, inventory, calendar,
          <h2>Business</h2>
          **customers, finance, pickup
          <h2>settings</h2>
          
        </div>

        <div>
          **revenue daily,weekly,monthly, yearly
        </div>

        <div className='best-sale'>
          <h2>Todays Best Sale</h2>
          ** analytics calendar with options of day,week,month, and yearly best sale(sales trend) with downloadable csv
        </div>

        <div>
          **section for reserves products with names of the customer
        </div>

        <div>
          **inventory alerts
        </div>

          <button onClick={logout} className='btn-logout'>Log out</button>
        
      
      </section>
    </main>
  );
}