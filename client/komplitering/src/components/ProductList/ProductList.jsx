import { Link } from "react-router-dom";

function ProductList({ products }) {
  return (
    <section className="popular-products">
      <div className="popular-products-grid">

{products.length > 0 ? (
  products.map((product) => (
    <Link to={`/popularProducts/${product.id}`} key={product.id}>
      <div className="product-card">
        <div className="product-img">
          <img src={product.img} alt={product.title} />
          <span className="product-heart">❤️</span>
        </div>

        <div className="product-info">
          <span className="produckt-brand">
            <h3>{product.title}</h3>
            <p>{product.brand}</p>
          </span>

          <span className="product-price">
            {product.price} kr
          </span>
        </div>
      </div>
    </Link>
  ))
) : (
  <p>Inga produkter hittades.</p>
)}

      </div>
    </section>
  );
}

export default ProductList;