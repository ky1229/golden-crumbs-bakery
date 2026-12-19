import './home.css';

export default function Home() {
  return (
    <section id="home" className="home">
      <img className="hero-image" src="/images/hero.png" alt="" />
      <header className="header">
        <nav className="nav-bar" aria-label="Main">
          <a href="#home" className="brand">🧁 Golden Crumbs</a>

          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#reserve">Reservations</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <a href="#reserve" className="home-btn home-btn--dark">Reserve Now →</a>
        </nav>
      </header>

      <div className="hero-content">
        <p className="eyebrow">Baked fresh every morning</p>

        <h1>
          Don't miss the taste of <span className="love">love </span>
          <span className="heart" aria-hidden="true"> ♡</span>
        </h1>
        
        <p className="hero-lead">
          Reserve your favorite pastries, cakes, and breads online, then pick
          them up warm from our oven.
        </p>

        <div className="hero-actions">
          <a href="#products" className="home-btn home-btn--dark">Explore Menu →</a>
          <a href="#reserve" className="home-btn home-btn--ghost">Make a Reservation</a>
        </div>
      </div>
    </section>
  );
}