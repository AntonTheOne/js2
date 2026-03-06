
import "./Details.css"

function Details({ product }) {
  if (!product) return <p>Laddar...</p>;

  return (
      <section className="product-info">
        <div className="product-info-grid">
          <div className="product-info-img">
            <img src={product.img} alt={product.title} />
            <span className="product-info-heart">❤️</span>
          </div>

          <div className="product-info-info">
            <h1>{product.title}</h1>
            <p>Brand: {product.brand}</p>
            <p>{product.description}</p>
            <p>Pris: {product.price}</p>
            <button>Lägg i varukorg</button>
          </div>
        </div>
      </section>
  );
}

export default Details;