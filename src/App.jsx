import { BrowserRouter, Routes, Route } from "react-router-dom"
import Category from "./components/Category";
import { Provider } from "react-redux";
import { store } from "./redux/Store";
import Home from "./components/Home"
import { Product } from "./components/Product";
import { useProducts } from "./hooks/useProducts";
import Cart from "./components/Cart";
import Wishlist from "./components/WishList";
import CheckOut from "./components/CheckOut";
import Payment from "./components/Payment";
import Header from "./components/Header";

function AppContent() {
  useProducts();

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:categorySlug" element={<Category />} />
        <Route path="/product/:productID" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/checkout/payment" element={<Payment />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <AppContent />
      </Provider>
    </div>
  );
}

export default App;
