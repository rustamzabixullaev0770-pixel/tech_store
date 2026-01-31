import React from 'react'
import OrrangeBtn from '../../Components/OrangeBtn'
import PrimaryBtn from '../../Components/PrimaryBtn'
import { NavLink } from 'react-router-dom'
import headimg from '../../assets/img/imgheader.png'

export default function HomeHeader() {
  return (
    <div className=' bg-gray-200'>
      <div className='py-28 px-36 grid grid-cols-12 items-center max-w-[1440px] mx-auto'>
      <div className='col-span-6'>
        <h1 className='text-6xl font-bold mb-12'><span className='text-blue-800'>TechStore</span> haqida <br /> qisqacha.</h1>
        <p className='text-xl mb-8 text-gray-600 font-bold'>Bu saytda siz o'zingizga kerakli elektronika <br /> buyumlarini qulay narxlarda sotib olishingiz mumkin. <br /> Tez yetkazib berish va eng yaxshi xizmat ko'rsatish.</p>
        <NavLink to = '/shop'><PrimaryBtn text='Mahsulotlar' /></NavLink>
      </div>
      <div className='col-span-6'>
        <img className='rounded-lg border-2' src={headimg} alt="" />
      </div>
    </div>
    </div>
  )
}
