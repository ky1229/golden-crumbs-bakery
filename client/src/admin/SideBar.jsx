import './SideBar.css';
import { NavLink } from 'react-router-dom';

const links =[
  {to: 'admin/dashboard', label: 'Overview', end: true},
  {to: 'admin/dashboard/orders', label: 'Orders'},
  {to: 'admin/dashboard/recipes', label: 'Recipes'},
  {to: 'admin/dashboard/products-pricing', label: 'Products & Pricing'},
  {to: 'admin/dashboard/inventory', label: 'Inventory'},
  {to: 'admin/dashboard/calendar', label: 'Calendar'},
];

export default function SideBar() {
  return (
    <aside className='sidebar'>
      <nav className='navbar' aria-label="Admin">
        {links.map((l)=>(
          <NavLink key={l.to} to={l.to} end={l.end} className="sectionNavBar">
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
