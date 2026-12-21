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

const businessLinks = [
  {to: 'admin/dashboard/customers', label: 'Customers'},
  {to: 'admin/dashboard/finance', label: 'Finance'},
  {to: 'admin/dashboard/pickup', label: 'Pick Up'},
];

const settingLinks = [
  {to: 'admin/dashboard/revenue', label: 'Revunue'},
  {to: 'admin/dashboard/weekly', label: 'Weekly'},
  {to: 'admin/dashboard/monthly', label: 'Monthly'},
  {to: 'admin/dashboard/yearly', label: 'Yearly'},
]

export default function SideBar() {
  return (
    <aside className='sidebar'>
      <nav className='navbar' aria-label="Admin">
        <h2>Bakery Operations</h2>
        {links.map((l)=>(
          <NavLink key={l.to} to={l.to} end={l.end} className="sectionNavBar">
            {l.label}
          </NavLink>
        ))}

        <h2> Business </h2>
        {businessLinks.map((bl)=> (
          <NavLink key={bl.to} to={bl.to} end={bl.end} className="sectionNavBar">
            {bl.label}
          </NavLink>
        ))}

        <h2> Settings </h2>
        {settingLinks.map((sl)=> (
          <NavLink key={sl.to} to={sl.to} end={sl.end} className="sectionNavBar">
            {sl.label}
          </NavLink>
        ))}
        <h2> Todays Best Sale</h2>
      </nav>
    </aside>
  );
}
