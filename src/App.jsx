import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import PrimarySearchAppBar from "./assets/components/NavBar";
import AllCards from "./assets/components/AllCards";
import DisplayCart from "./assets/components/DisplayCart";
import Login from "./assets/components/Login";
import axios from "axios";
import ProductDetails from "./assets/components/ProductDetails";
import PaymentForm from "./assets/components/PaymentForm";

export default function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [user, setUser] = useState(localStorage.getItem("username") || null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  useEffect(() => {
    if (cart.length > 0 && user) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, user]);
const addToCart = async (item) => {
  if (!user) {
    alert("Please login first 🚪");
    return;
  }

  setCart((prevCart) => {
    // Check if product already exists
    const existingIndex = prevCart.findIndex((p) => p.id === item.id);

    if (existingIndex !== -1) {
      // Increase quantity if exists
      const updatedCart = [...prevCart];
      updatedCart[existingIndex] = {
        ...updatedCart[existingIndex],
        quantity: (updatedCart[existingIndex].quantity || 1) + 1,
      };
      return updatedCart;
    } else {
      // Add new item with quantity 1
      return [...prevCart, { ...item, quantity: 1 }];
    }
  });

  // Optional backend sync
  try {
    await axios.post("https://dummyjson.com/carts", {
      userId: 1,
      date: new Date().toISOString().slice(0, 10),
      products: cart.map((p) => ({
        productId: p.id,
        quantity: p.quantity || 1,
      })),
    });
    console.log("Cart synced ✅");
  } catch (err) {
    console.error("Cart sync failed:", err);
  }
};

  // const addToCart = async (item) => {
  //   if (!user) {
  //     alert("Please login first 🚪");
  //     return;
  //   }
  //   const updatedCart = [...cart, item];
  //   setCart(updatedCart);

  //   try {
  //     await axios.post("https://dummyjson.com/carts", {
  //       userId: 1, 
  //       date: new Date().toISOString().slice(0, 10),
  //       products: updatedCart.map((p) => ({
  //         productId: p.id,
  //         quantity: 1,
  //       })),
  //     });
  //     console.log("Cart synced ✅");
  //   } catch (err) {
  //     console.error("Cart sync failed:", err);
  //   }
  // };

  return (
    <Router>
      {user && (
        <PrimarySearchAppBar
          cart={cart}
          setCart={setCart}
          onSearchResults={setProducts} 
        />
      )}
      <Routes>
        <Route
          path="/login"
          element={<Login setUser={setUser} setToken={setToken} />}
        />
        <Route
          path="/"
          element={
            user ? (
              <AllCards addToCart={addToCart} products={products} /> 
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/cart"
          element={
            user ? (
              <DisplayCart cart={cart} setCart={setCart} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/product/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />
      <Route path="/payment" element={<PaymentForm />}/>
      </Routes>
    </Router>
  );
}
