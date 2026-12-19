import { useEffect, useRef, useState } from 'react';
import ProductCard from './ProductCard';
import './products.css'

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const rowRef = useRef(null);
  useEffect(() => {
    fetch('/api/products.php')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setError('Could not load the menu. Please try again later.'))
      .finally(() => setLoading(false));
  }, []);

const scrollRow = (direction) => {
  if(!rowRef.current) return;
  const scrollAmount = direction === 'left' ? -320 : 320;
  rowRef.current.scrollBy({left: scrollAmount, behavior: 'smooth'});
};

  return (
    <section id="products" className="products">   
    <div className="menu-header">
      <h2 className="today-menu">Today's menu</h2>

      {!loading && !error && products.length > 0 && (
        <div className="scroll-controls">
              <button 
              type="button" 
              onClick={() => scrollRow('left')} 
              className="scroll-btn" 
              aria-label="Scroll left"
              >
                ‹
              </button>

              <button 
              type="button" 
              onClick={() => scrollRow('right')} 
              className="scroll-btn" 
              aria-label="Scroll rigth"
              >
                ›
              </button>
          </div>
        )}
  </div>  

  {loading && <p>Loading…</p>}
  {error && <p role="alert">{error}</p>}
  {!loading && !error && products.length === 0 && <p>No Products yet.</p>}
  
  <div className="products-grid" ref={rowRef}>                 
    {products.map((p) => (
      <ProductCard key={p.id} product={p} />
    ))}
  </div>
</section>
  );
}