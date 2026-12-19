import './ProductCard.css';

function ProductCard({ product, onReserve }) {
  const stock = Number(product.stock);
  const soldOut = stock <= 0;
  const low = !soldOut && stock <= 5;

  return (
    <article className={`product-card ${soldOut ? 'is-soldout' : ''}`}>
      {product.image_path ? (
        <img
          className="product-card__img"
          src={`/${product.image_path}`}
          alt={product.name}
          loading="lazy"
        />
      ) : (
        <div className="product-card__img product-card__img--empty" aria-hidden="true">🥖</div>
      )}

      <div className="product-card__body">
        <h3>{product.name}</h3>

        <p className={`product-card__stock ${soldOut ? 'soldout' : low ? 'low' : 'ok'}`}>
          {soldOut ? 'Out of stock' : low ? `Only ${stock} left` : `${stock} available`}
        </p>

        <p className="product-card__price">₱{Number(product.price).toFixed(2)}</p>

        {!soldOut && (
          <button className="product-card__btn" onClick={() => onReserve?.(product)}>
            Reserve
          </button>
        )}
      </div>
    </article>
  );
}

export default ProductCard;