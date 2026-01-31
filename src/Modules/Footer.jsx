import React from 'react'
import logo from './../assets/img/tech_store.png'

export default function Footer() {
    return (
        <div className='bg-[#21293C] py-14'>
            <div className='max-w-[1440px] mx-auto'>
                <div className=' px-36'>
                    <div className='text-white flex flex-col gap-4'>
                        <img className='h-16 w-48 mb-4' src={logo} alt="tech_store-image" />
                        <div>
                            <h3 className='text-xl font-bold'>Platforma asoschisi:</h3>
                            <p>Zabixullaev Rustam</p>
                        </div>
                        <div>
                            <h3 className='text-xl font-bold'>Gmail:</h3>
                            <p>rustamzabixullaev0770@gmail.com</p>
                        </div>
                    </div>
                </div>
                <hr className='my-12 border-gray-200' />
                <div>
                    <p className='text-gray-500 text-center'>@ 2026 Zabixullaev Rustam Ravshanovich | gmail: ustamzabixullaev0770@gmail.com</p>
                </div>
            </div>
        </div>
    )
}
