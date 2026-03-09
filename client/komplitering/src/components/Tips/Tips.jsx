import "./Tips.css"
import { Link } from "react-router-dom";

function Tips({ popularProducts }) {
  return (
    <>
      <section className="tips">
        <h1>Liknade produkter</h1>
        <div className="tips-grid">
          {popularProducts.map((item) => (
            <Link key={item.slug} to={`/popularProducts/${item.slug}`}>
              <div className="tips-card">
                <div className="tips-item">
                  <img src={item.img} alt={item.title} />
                  <div className="tips-info">
                    <div className="tips-info-info">
                      <p>{item.title}</p>
                      <p>{item.brand}</p>
                    </div>
                    <p>{item.price} kr</p>
                  </div>
                </div>
              </div>
            </Link>

          ))}
        </div>
      </section>
    </>
  );
}

export default Tips;