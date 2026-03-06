import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Details from "../../components/Details/Details";
import Tips from "../../components/Tips/Tips";


function ProductDetails() {
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [popularProducts, setPopularProducts] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8000/api/productsData/${params.id}`)
      .then(res => {
        return res.json();
      })
      .then(data => setProduct(data))
  }, [params.id]);

  useEffect(() => {
    fetch("http://localhost:8000/api/productsData")
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(p => p.id !== Number(params.id));
        const top3 = filtered.slice(0, 3);
        setPopularProducts(top3);
      });
  }, [params.id]);

  return (
    <>

      <Header />

      <Details product={product} />

      <Tips popularProducts={popularProducts}/>

      <Footer />
    </>


  );
}

export default ProductDetails;