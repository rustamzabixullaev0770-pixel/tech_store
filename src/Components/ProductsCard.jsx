import React from "react";
import { useNavigate } from "react-router-dom";
import PrimaryBtn from "./PrimaryBtn";

export default function ProductsCard({ id, img, name, price }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!id) {
      console.error("Product ID undefined!");
      return;
    }
    navigate(`/shop/${id}`);
  };

  return (
    <div
      className="border-2 p-4 w-full h-96 rounded-xl bg-gray-400 flex flex-col gap-2 cursor-pointer hover:shadow-lg transition"
    >
      <img className="rounded-lg h-2/3 bg-white" src={img} alt={name} />
      <h2 className="text-xl text-gray-950 font-bold">{name}</h2>
      <p className="text-lg font-bold text-gray-800">{price} so'm</p>
      <PrimaryBtn btn={handleClick} text="Sotib olish" />
    </div>
  );
}
