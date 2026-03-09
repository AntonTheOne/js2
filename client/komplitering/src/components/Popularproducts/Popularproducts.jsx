import "./Popularproducts.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Popularproducts({ products }) {
  const [maxProducts, setMaxProducts] = useState(4);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px)");

    const handleChange = (e) => {
      setMaxProducts(e.matches ? 8 : 4);
    };

    handleChange(mediaQuery);
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <>
      <section className="popular-products">
        <div className="popular-products-grid">
          {products.slice(0, maxProducts).map((product) => (
            <Link to={`/popularProducts/${product.slug}`} key={product.slug}>
              <div className="product-card" key={product.id}>
                <div className="product-img">
                  <img src={product.img} alt={product.title} />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-heart"
                    viewBox="0 0 16 16"
                  >
                    <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
                  </svg>
                </div>

                <div className="product-info">
                  <span className="produckt-brand">
                    <h3>{product.title}</h3>
                    <p>{product.brand}</p>
                  </span>

                  <span className="product-price">{product.price} kr</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default Popularproducts;