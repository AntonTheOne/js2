import Home from "./pages/Home/Home";
import { Routes, Route, BrowserRouter } from "react-router";
import ProductDetails from "./pages/ProductDetails/ProductDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/popularProducts/:id" element={<ProductDetails />} />
        </Routes>
      </BrowserRouter>
    </>

  );
}

export default App;