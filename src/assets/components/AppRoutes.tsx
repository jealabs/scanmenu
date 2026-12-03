import { Route, Routes } from "react-router-dom";
import App from "../../App";
import MealDetail from "../pages/MealDetail";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import type { CartItem, MealDetailData } from "../../types";
import { useState } from "react";

export default function AppRoutes() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (meal: MealDetailData) => {
    const exists = cart.some((item) => item.idMeal === meal.idMeal);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.idMeal === meal.idMeal
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, {idMeal: meal.idMeal, strMeal: meal.strMeal, strMealThumb: meal.strMealThumb, quantity: + 1}])
    }
  };
  
  console.log(cart)
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/meal/:id" element={<MealDetail onAdd={addToCart} />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
    </Routes>
  );
}
