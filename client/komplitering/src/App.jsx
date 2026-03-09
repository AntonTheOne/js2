import Home from "./pages/Home/Home";
import { Routes, Route, BrowserRouter } from "react-router";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Search from "./pages/Search/Search"
import Pruducts from "./pages/Admin/products";
import NewProducts from "./pages/Admin/New";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/popularProducts/:slug" element={<ProductDetails />} />
          <Route path="/search" element={<Search />} />
          <Route path="/admin/products" element={<Pruducts />} />
          <Route path="/admin/products/new" element={<NewProducts />} />
        </Routes>
      </BrowserRouter>
    </>

  );
}

export default App;