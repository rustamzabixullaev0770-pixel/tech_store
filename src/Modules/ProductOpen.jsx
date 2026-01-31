import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import getData from "../Api/axiosInstance";

export default function ProductOpen() {
  const { productId } = useParams();

  const getProduct = async () => {
    const res = await getData.get(`/products/${productId}`);
    return res.data;
  };

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", productId],
    queryFn: getProduct,
  });

  if (isLoading) return <div className="p-10">Yuklanmoqda...</div>;
  if (isError) return <div className="p-10 text-red-500">Xatolik yuz berdi</div>;
  if (!product) return <div className="p-10">Mahsulot topilmadi</div>;

  const addToBasket = () => {
    const basket = JSON.parse(localStorage.getItem("basket")) || [];

    const index = basket.findIndex(item => item.id === product.id);
    if (index !== -1) {
      basket[index].quantity += 1;
    } else {
      basket.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("basket", JSON.stringify(basket));
  };


  return (
    <div className="px-36 py-24">
      <div>
        <h1 className="text-6xl font-bold">{product.name}</h1>
        <div className="flex gap-12 my-14">
          <img src={product.img} alt={product.name} className="w-96 border-2 rounded-xl" />
          <p className="text-3xl text-gray-700">{product.description}</p>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-4xl text-orange-600 font-bold">Narxi: {product.price} so'm</p>
          <button
            onClick={addToBasket}
            className='bg-orange-500 py-4 px-4 text-white rounded-sm' 
          >
            Savatga qo'shish
          </button>
        </div>
      </div>
      <hr className="border-2 border-blue-950 my-12" />
    </div>
  );
}
