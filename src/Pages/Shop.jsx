import React from 'react'
import AirPods from '../Modules/Shop Modules/AirPods'
import Chehol from '../Modules/Shop Modules/Chehol'
import PowerBank from '../Modules/Shop Modules/PowerBank'
import Quvvatlagich from '../Modules/Shop Modules/Quvvatlagich'
import Soatlar from '../Modules/Shop Modules/Soatlar'

export default function Shop() {
  return (
    <div className='px-36 py-20 flex flex-col gap-16'>
      <div className='flex flex-col gap-10'>
        <div className='flex justify-center items-center'>
          <p className='text-blue-800 text-5xl font-bold text-center'>Quloqchinlar</p>
        </div>
        <hr className='border-2 border-blue-900'/>
        <AirPods />
      </div>
      <div className='flex flex-col gap-10'>
        <div className='flex justify-center items-center'>
          <p className='text-blue-800 text-5xl font-bold text-center'>Soatlar</p>
        </div>
        <hr className='border-2 border-blue-900'/>
        <Soatlar />
      </div>
      <div className='flex flex-col gap-8'>
        <div className='flex justify-center items-center'>
          <p className='text-blue-800 text-5xl font-bold text-center'>Chehollar</p>
        </div>
        <hr className='border-2 border-blue-900'/>
        <Chehol />
      </div>
      <div className='flex flex-col gap-8'>
        <div className='flex justify-center items-center'>
          <p className='text-blue-800 text-5xl font-bold text-center'>PowerBanklar</p>
        </div>
        <hr className='border-2 border-blue-900'/>
        <PowerBank />
      </div>
      <div className='flex flex-col gap-8'>
        <div className='flex justify-center items-center'>
          <p className='text-blue-800 text-5xl font-bold text-center'>Quvvatlagichlar</p>
        </div>
        <hr className='border-2 border-blue-900'/>
        <Quvvatlagich />
      </div>
    </div>
  )
}
