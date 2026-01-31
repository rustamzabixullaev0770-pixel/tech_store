import { useState } from "react";
import { useNavigate } from "react-router-dom";
import getData from "../../Api/axiosInstance";

export default function Login() {
  const navigate = useNavigate();
  const [name, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
      const res = await getData.get("/users");

      const user = res.data.find(
        (u) => u.name === name && u.password === password
      );

      if (!user) {
        alert("Login yoki parol xato");
        return;
      }

      localStorage.setItem("user", JSON.stringify(user));
      navigate("/akaunt");

      console.log(error);
  };

  return (
    <div className="mx-auto w-1/3 border flex flex-col px-12 py-24 gap-8 bg-blue-500 rounded-xl mt-24">
      <div className="flex flex-col gap-4">
        <label className="text-xl text-blue-950 font-bold">Login kiriting</label>
        <input className="outline-none border p-2 rounded bg-blue-300" type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="flex flex-col gap-4">
        <label className="text-xl text-blue-950 font-bold">Parol kiriting</label>
        <input className="outline-none border p-2 rounded bg-blue-300" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)}/>
      </div>
      <button className='bg-orange-500 py-2 px-3 text-white rounded-sm w-1/2' onClick={handleLogin}>Login</button>
    </div>
  );
}
