import Home from "./pages/Home/Home";
import { Routes, Route, BrowserRouter } from "react-router";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Search from "./pages/Search/Search"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/popularProducts/:id" element={<ProductDetails />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </BrowserRouter>
    </>

  );
}

export default App;