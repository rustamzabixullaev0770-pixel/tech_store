import React from 'react'
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import watchs from '../../assets/img/watchs.png'
import powerbank from '../../assets/img/powerbank.webp'
import airpods from '../../assets/img/airpods.webp'

export default function CaruselHeader() {
  return (
    <Carousel className='py-16 px-36 bor max-w-[1440px] mx-auto' autoPlay={true}        infiniteLoop={true}    interval={3000} showThumbs={false} showStatus={false} stopOnHover={false}
    >
      <div className='h-[500px] rounded-xl overflow-hidden border-2'>
        <img 
          className='w-full h-full object-cover' 
          src={watchs}
        />
      </div>
      <div className='h-[500px] rounded-xl overflow-hidden border-2'>
        <img 
          className='w-full h-full object-cover' 
          src={powerbank}
        />
      </div>
      <div className='h-[500px] rounded-xl overflow-hidden border-2'>
        <img 
          className='w-full h-full object-cover' 
          src={airpods}
        />
      </div>
    </Carousel>
  );
}