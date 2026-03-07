import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ProductList from "../../components/ProductList/ProductList"; // <-- här nya komponenten

function Search() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = params.get("q");

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8000/api/search?q=${query}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      });
  }, [query]);

  return (
    <>
      <Header />

      <h1>Hittade {products.length} produkter</h1>

      <ProductList products={products} />

      <Footer />
    </>
  );
}

export default Search;