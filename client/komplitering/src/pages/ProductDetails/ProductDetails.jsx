import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Details from "../../components/Details/Details";
import Tips from "../../components/Tips/Tips";

function ProductDetails() {
  const { slug, id } = useParams(); // bara ett anrop

  const [product, setProduct] = useState(null);
  const [popularProducts, setPopularProducts] = useState([]);

  useEffect(() => {
    if (!slug) return; // skyddar mot undefined
    fetch(`http://localhost:8000/api/productsData/${slug}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error("Fetch error:", err));
  }, [slug]);

  useEffect(() => {
    fetch("http://localhost:8000/api/productsData")
      .then(res => res.json())
      .then(data => {
        if (!slug) return;
        const filtered = data.filter(p => p.slug !== slug); // filtrera bort samma
        setPopularProducts(filtered.slice(0, 3));
      })
      .catch(err => console.error("Fetch error:", err));
  }, [slug]);

  // Rendera inte Details förrän product finns
  if (!product) return <p>Loading...</p>;

  return (
    <>
      <Header />
      <Details product={product} />
      <Tips popularProducts={popularProducts} />
      <Footer />
    </>
  );
}

export default ProductDetails;