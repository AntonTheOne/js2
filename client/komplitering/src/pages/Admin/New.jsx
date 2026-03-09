import "./Admin.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";



function NewProducts() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [img, setImg] = useState("");
  const [brand, setBrand] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");

    const navigate = useNavigate();

function handleSubmit(e) {
  e.preventDefault();


  const newProduct = {
    title,
    description,
    img,
    brand,
    sku,
    price
  };

  fetch("http://localhost:8000/api/productsData", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newProduct)
  })
  .then(res => res.json())
  .then(data => {
    console.log("Produkt sparad:", data);
    // Navigera tillbaka till sidan med produkterna
    navigate("/admin/products");
  })
  .catch(err => console.error(err));
}
  return (
    <>
      <section className="admin-page">
        <div className="admin-header">
          <header>
            <Link to="/admin/products"><h1>Administartion</h1></Link>
          </header>
        </div>

        <div className="admin-main">
          <div className="admin-sider">
            <p>Produkter</p>
          </div>

          <div className="admin-info">

            <div className="admin-lin">
              <h1>Ny Produkt</h1>
            </div>

          <div className="form">
<form onSubmit={handleSubmit}>

              <label>Namn</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <label>Beskrivning</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <label>Bild</label>
              <input
                type="text"
                value={img}
                onChange={(e) => setImg(e.target.value)}
              />

              <label>Märke</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              />

              <label>SKU</label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
              />

              <label>Pris</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />

              <button type="submit">Skapa Produkt</button>

            </form>

          </div>
            

          </div>
          
        </div>

        
      </section>

      
    </>
  );
}

export default NewProducts;