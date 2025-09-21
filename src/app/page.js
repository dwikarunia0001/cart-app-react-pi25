'use client'
import Navbar from "./navbar";
import CartList from "./cartList";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
      try {
        const { data } = await axios('https://fakestoreapi.com/products?limit=5');
        setProducts(data);
        const initialCart = data.map(product => ({
          id: product.id,
          name: product.title,
          price: product.price,
          image: product.image,
          quantity: 1
        }));
        setCartItems(initialCart);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };


  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const totalItemsInCart = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-scree text-black">
      <Navbar totalItems={totalItemsInCart} />
      <CartList
        items={cartItems}
        onQuantityChange={updateQuantity}
      />
    </div>
  );
}
