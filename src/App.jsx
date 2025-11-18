import React, { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart"; // ✅ on importe le panier
import "./index.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Section from "./components/Section";
import Footer from "./components/Footer";
import ChatBotButton from "./components/ChatBotButton";

export default function App() {
  // 🛒 État du panier
  const [cart, setCart] = useState([]);
  // 👁️‍🗨️ État pour afficher ou cacher le panier
  const [showCart, setShowCart] = useState(false);

  // ➕ Fonction pour ajouter un produit au panier
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // 🔢 Compter le nombre total d'articles dans le panier
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  // 🪄 Juste pour voir le contenu du panier dans la console
  useEffect(() => {
    console.log("Panier :", cart);
  }, [cart]);

  return (
    <div className="container">
      <Header></Header>
      <HeroSection></HeroSection>
      {/* 🔘 Bouton pour ouvrir/fermer le panier */}
      <button className="cart-toggle" onClick={() => setShowCart(!showCart)}>
        🛒 ({totalItems})
      </button>

      {/* 🧩 Liste des produits */}
      <ProductList addToCart={addToCart} />
      <Section> </Section>
      <ProductList addToCart={addToCart} />
      <Section> </Section>
      <Footer></Footer>

      <ChatBotButton />
      {/* 🛍️ Panier (affiché uniquement si showCart = true) */}
      {showCart && <Cart cart={cart} setCart={setCart} />}
    </div>
  );
}
