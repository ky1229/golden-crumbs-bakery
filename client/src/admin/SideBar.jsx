export default function SideBar () {
    return(
        <section className="sidebar">
            <nav className="navbar">
                <a href="orders" className="sectionNavBar"> Orders </a>
                <a href="recipes" className="sectionNavBar"> Recipes</a>
                <a href="products&pricing" className="sectionNavBar"> Products & Pricing</a>
                <a href="inventory" className="sectionNavBar"> Inventory </a>
                <a href="calendar" className="sectionNavBar"> Calendar</a>
            </nav>
        </section>
    ) 
}