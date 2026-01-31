import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function Basket() {
  const [basket, setBasket] = useState([]);

  useEffect(() => {
    const savedBasket = JSON.parse(localStorage.getItem("basket")) || [];
    setBasket(savedBasket);
  }, []);

  const removeItem = (id) => {
    const updatedBasket = basket.filter(item => item.id !== id);
    setBasket(updatedBasket);
    localStorage.setItem("basket", JSON.stringify(updatedBasket));
  };

  const updateQuantity = (id, delta) => {
    const updatedBasket = basket.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + delta;
        return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
      }
      return item;
    });
    setBasket(updatedBasket);
    localStorage.setItem("basket", JSON.stringify(updatedBasket));
  };

  const total = basket.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!basket.length) return (
    <div className="px-36 text-xl py-24 flex flex-col gap-12">
      <h1 className="text-5xl font-bold">Hozircha hech nima yoq!</h1>
      <div className="flex items-center gap-36">
        <h3 className="text-2xl font-bold">Buyurtma qilsih uchun </h3>
        <NavLink to = '/shop'><button className='bg-orange-500 py-2 px-8 text-white rounded-sm'>Shop</button></NavLink>
      </div>
    </div>
  )

  return (
    <div className="px-36 py-24 flex flex-col gap-6">
      {basket.map(item => (
        <div key={item.id} className="flex items-center gap-4 border-2 p-6 rounded-xl">
          <img src={item.img} alt={item.name} className="w-24 h-24 object-cover rounded" />
          <div className="flex-1">
            <h2 className="text-xl font-bold">{item.name}</h2>
            <p className="text-gray-700">Narxi: {item.price} so'm</p>
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => updateQuantity(item.id, -1)}
                className="px-2 py-1 bg-gray-200 rounded"
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, 1)}
                className="px-2 py-1 bg-gray-200 rounded"
              >
                +
              </button>
            </div>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            O'chirish
          </button>
        </div>
      ))}

      <div className="text-right text-2xl font-bold mt-4">
        Jami: {total} so'm
      </div>
    </div>
  );
}
