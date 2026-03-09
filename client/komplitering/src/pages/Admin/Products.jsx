import "./Admin.css";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";


function Pruducts() {

      useEffect(() => {
    document.title = "Administartion";
  }, []);

  const params = useParams();

  const [products, setProducts] = useState([]);


  useEffect(() => {
    fetch("http://localhost:8000/api/productsData")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);


  return (
    <>

      <section className="admin-page">
        <div className="admin-header">
          <header>
           <Link to="/admin/products"><h1>Administration</h1> </Link> 
          </header>
        </div>
        <div className="admin-main">
          <div className="admin-sider">
            <p>Produkter</p>
          </div>
          <div className="admin-info">
            <div className="admin-lin">
              <h1>Produkter</h1>
              <Link to="/admin/products/new"><button>Ny produkt</button></Link>
            </div> 


            <table>
              <thead>
                <tr>
                  <th>Namn</th>
                  <th>SUK</th>
                  <th>Pris</th>
                </tr>
              </thead>

              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    <td>{product.title}</td>
                    <td>{product.brand}</td>
                    <td>{product.price} kr</td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        </div>
      </section>

    </>
  );
}

export default Pruducts;