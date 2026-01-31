import React from 'react';
import OrangeBtn from '../Components/OrangeBtn';
import { IoSearchSharp } from 'react-icons/io5';
import { FaRegUser } from 'react-icons/fa';
import { SlBasket } from 'react-icons/sl';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from './../assets/img/tech_store.png'

export default function NavBar() {
  const navigate = useNavigate();

  const handleAccount = () => {
    const user = localStorage.getItem("user");

    if (user) {
      navigate("/akaunt");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className='bg-[#21293C]'>
      <div className='px-36 py-2 flex justify-between items-center max-w-[1440px] mx-auto'>
        <div>
          <img className='h-16 w-48' src={logo} />
        </div>

        <div className='flex items-center'>
          <input
            className='bg-white py-1 px-4 outline-none rounded-l-sm w-80'
            type="text"
            placeholder='Mahsulot nomi'
          />
          <OrangeBtn text={<IoSearchSharp />} />
        </div>

        <ul className='flex gap-6 text-gray-500 font-bold text-xl'>
          <NavLink to="/" ><li>Bosh sahifa</li></NavLink>
          <NavLink to="/shop" ><li>Shop</li></NavLink>
        </ul>

        <div className='flex gap-14 items-center'>
          <NavLink to='/basket'>
            <button>
              <SlBasket className='text-white text-3xl font-bold' />
            </button>
          </NavLink>

          <button onClick={handleAccount}>
            <FaRegUser className='text-white text-3xl font-bold' />
          </button>
        </div>
      </div>
    </div>
  );
}
