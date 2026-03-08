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
          <Route path="/popularProducts/:id" element={<ProductDetails />} />
          <Route path="/search" element={<Search />} />
          <Route path="/admin/pruducts" element={<Pruducts />} />
          <Route path="/admin/pruducts/new" element={<NewProducts />} />
        </Routes>
      </BrowserRouter>
    </>

  );
}

export default App;