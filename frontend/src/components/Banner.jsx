import React from 'react'
import HeroImg from '../assets/img/hero-img.png'
import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    // <div className='relative flex items-center bg-cover flext-start bg-center text-left h-svh w-full' style={{backgroundImage
    // : `url(${HeroImg})`}}>
    //     <div className='absolute top-0 right-0 bottom-0 left-0'></div>
    //         <main className='px-10 lg:px-24 z-10'>
    //             <div className='text-left'>
    //                 <h2 className='text-2xl text-white'>T-shirt / Tops</h2>
    //             </div>
    //             <p className='mt-3 text-white sm:mt-5 sm:max-w-xl text-6xl'>
    //             Summer 
    //             Value Pack
    //             </p>
    //             <p className='mt-3 text-white sm:mt-5 sm:max-w-xl text-2xl'>
    //             cool / colorful / comfy
    //             </p>
    //             <button className='border rounded mt-6 border-black hover:bg-white hover:text-black hover:border-black text-white bg-black w-44 h-12'>
    //              <Link to="/"> Shop Now</Link>  
    //             </button> 
    //         </main>

    // </div>

    <div
      className="relative flex items-center justify-start bg-cover bg-center w-full min-h-[60vh] md:min-h-[80vh] lg:min-h-screen"
      style={{ backgroundImage: `url(${HeroImg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-24 text-white max-w-2xl">

        <h2 className="text-sm md:text-lg tracking-wide">
          T-shirt / Tops
        </h2>

        <h1 className="mt-3 font-bold leading-tight text-3xl md:text-5xl lg:text-6xl">
          Summer <br /> Value Pack
        </h1>

        <p className="mt-3 text-sm md:text-lg lg:text-xl text-gray-200">
          cool / colorful / comfy
        </p>

        <button className="mt-6 px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-black hover:text-white transition">
          <Link to="/">Shop Now</Link>
        </button>

      </div>
    </div>
  )
}

export default Banner