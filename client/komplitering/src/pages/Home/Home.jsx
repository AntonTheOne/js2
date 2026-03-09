import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Hero from "../../components/Hero/Hero";
import { useState, useEffect } from "react";
import Popularproducts from "../../components/Popularproducts/Popularproducts";
import Spots from "../../components/Spots/spots";




function Home() {

      useEffect(() => {
    document.title = "Freaky Fashion";
  }, []);

  const [heroData, setHeroData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/heroData")
      .then(res => res.json())
      .then(data => setHeroData(data))
      .catch(err => console.error(err));
  }, []);

  const [popularProducts, setPopularProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/productsData")
      .then(res => res.json())
      .then(data => { setPopularProducts(data);
      })
  }, []);

  const [spotsData, setSpotsData] = useState([]);

    useEffect(() => {
    fetch("http://localhost:8000/api/spots")
      .then(res => res.json())
      .then(data => { setSpotsData(data);
      })
  }, []);
  



  if (!heroData) return <p>Laddar...</p>; // fallback medan data hämtas

  return (
    <>


      <Header />

      <main>  
        <Hero heroData={heroData} />

        <Spots spotsData={spotsData} />

        <Popularproducts products={popularProducts} />
      </main>

      <Footer />
    </>
  );
}

export default Home;