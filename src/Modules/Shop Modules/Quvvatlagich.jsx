import React from "react";
import ProductsCard from "../../Components/ProductsCard";
import getData from "../../Api/axiosInstance";
import { useQuery } from "@tanstack/react-query";

export default function Quvvatlagich() {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["quvvatlagich"],
    queryFn: async () => {
      const res = await getData.get("/products");
      return res.data.filter(product => product.category === "quvvatlagich");
    },
  });

  if (isLoading) return <div>Yuklanmoqda...</div>;
  if (error) return <div className="text-red-500">{error.message}</div>;
  if (!products?.length) return <div>Quvvatlagich mavjud emas</div>;

  return (
    <div className="grid grid-cols-4 gap-6">
      {products.map(product => (
        product.id && (
          <ProductsCard
            key={product.id}
            id={product.id}
            img={product.img}
            name={product.name}
            price={product.price}
          />
        )
      ))}
    </div>
  );
}
