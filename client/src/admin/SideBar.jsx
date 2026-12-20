import './SideBar.css';
import { NavLink } from 'react-router-dom';

export default function SideBar() {
  return (
    <section className="sidebar w-56 min-h-sreen p-5">
      <nav className="navbar">
        <NavLink to="/admin/dashboard/orders" className="sectionNavBar">Orders</NavLink>
        <NavLink to="/admin/dashboard/recipes" className="sectionNavBar">Recipes</NavLink>
        <NavLink to="/admin/dashboard/products-pricing" className="sectionNavBar">Products & Pricing</NavLink>
        <NavLink to="/admin/dashboard/inventory" className="sectionNavBar">Inventory</NavLink>
        <NavLink to="/admin/dashboard/calendar" className="sectionNavBar">Calendar</NavLink>
      </nav>
    </section>
  );
}
