import "./Popularproducts.css";
import { useState, useEffect } from "react";




function Popularproducts({ products }) {

const [maxProducts, setMaxProducts] = useState(4);

useEffect(() => {
  const mediaQuery = window.matchMedia("(min-width: 640px)");

  const handleChange = (e) => {
    setMaxProducts(e.matches ? 8 : 4);
  };

  handleChange(mediaQuery); // kör direkt vid laddning
  mediaQuery.addEventListener("change", handleChange);

  return () => mediaQuery.removeEventListener("change", handleChange);
}, []);



  return (
    <>
<section className="popular-products">
      <div className="popular-products-grid">

        {products.slice(0, maxProducts).map(product => (
          <div className="product-card" key={product.id}>
            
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
        ))}

      </div>
    </section>
    </>
  )
};

export default Popularproducts;