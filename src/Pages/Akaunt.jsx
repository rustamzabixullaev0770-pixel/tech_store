import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Akaunt() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUser(savedUser);
    } else {

      navigate("/login");
    }
  }, [navigate]);


  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };


  if (!user) return <div className="p-10">Yuklanmoqda...</div>;

  return (
    <div className="p-10 border rounded-xl shadow-md flex flex-col gap-4 px-36 py-24">
      <h1 className="text-3xl font-bold">Akaunt ma'lumotlari</h1>
      <p className="text-3xl">
        <span className="font-bold text-3xl">Ism:</span> {user.name}
      </p>
      <p className="text-3xl">
        <span className="font-bold text-3xl">Email:</span> {user.email}
      </p>
      <p className="text-3xl">
        <span className="font-bold text-3xl">Username:</span> {user.username}
      </p>

      <button
        onClick={logout}
        className="mt-4 w-1/4 bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
      >
        Chiqish
      </button>
    </div>
  );
}
