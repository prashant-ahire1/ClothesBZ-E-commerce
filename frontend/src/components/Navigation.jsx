import React, { useState } from 'react'
import { AccountIcon } from './common/AccountIcon';
import { Wishlist } from './common/WishList';
import { CartIcon } from './common/CartIcon';
import './css/Navigation.css';
import { Link, NavLink, useNavigate } from 'react-router-dom';
// import logo from "../data/ClothesBz_Logo.jpg";
import { MdContactPhone } from "react-icons/md";
import { countCartItems } from './Store/Features/cart';
import { useSelector } from 'react-redux';



const Navigation = ({ variant = "default" }) => {
  // const [open, setOpen] = useState(false);
  const cartLength = useSelector(countCartItems);
  const navigate = useNavigate();

  return (
    // <nav className='flex items-center py-6 px-16 justify-between gap-18 custom-nav'>

    // <nav className="flex  items-center py-4 px-4 md:px-16 justify-between custom-nav relative">
    //   <div className='hidden md:flex justify-around items-center gap-6'>
    //     {/* Logo */}
    //     {/* <a href="/">
    //         <img src={logo} alt="" />+
    //       </a> */}
    //     <a className='text-3xl text-black font-bold gap-8' href='/'>ClothesBZ</a>
    //   </div>

    //   {variant === "default" &&
    //     <div className='flex flex-wrap items-center gap-10'>
    //       <ul className='flex gap-14 text-gray-600 hover:text-black'>
    //         <li><NavLink to='/' className={({ isActive }) => isActive ? 'active-link' : ''}>Shop</NavLink></li>
    //         <li><NavLink to='/men' className={({ isActive }) => isActive ? 'active-link' : ''}>Men</NavLink></li>
    //         <li><NavLink to='/women' className={({ isActive }) => isActive ? 'active-link' : ''}>Women</NavLink></li>
    //         <li><NavLink to='/kids' className={({ isActive }) => isActive ? 'active-link' : ''}>Kids</NavLink></li>

    //       </ul>
    //     </div>
    //   }

    //   {/* {variant === "default" &&} */}

    //      {/* <div className='hidden md:flex justify-center'> */}
    //        {/* Search bar */}
    //        {/* <div className='border rounded flex overflow-hidden'>
    //          <div className="flex items-center justify-center px-4 border-1">
    //            <svg className="h-4 w-4 text-grey-dark" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.32 14.9l5.39 5.4a1 1 0 0 1-1.42 1.4l-5.38-5.38a8 8 0 1 1 1.41-1.41zM10 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" /></svg>
    //           <input type="text" className="px-4 py-2 outline-none" placeholder="Search" />
    //          </div>
    //      </div>
    //     </div> */}
      

    //   <div className='hidden md:flex  items-center  gap-4'>
    //     {variant === "default" &&

    //       <ul className='flex gap-8 '>
    //         <li><button><Wishlist /></button></li>
    //         <li><button onClick={() => navigate('/account-details/profile')}><AccountIcon /></button></li>
    //         <li><Link to='/cart-items' className='flex flex-wrap'><CartIcon />
    //           {cartLength > 0 && <div className='absolute ml-6 inline-flex items-center justify-center h-6 w-6 bg-black text-white rounded-full border-2 text-xs border-white'>{cartLength}</div>}
    //         </Link></li>
    //         <li className='mt-2 pt-2'><Link to="/contact-Page">< MdContactPhone /></Link></li>
    //       </ul>}

    //     {
    //       variant === "auth" &&
    //       <ul className='flex gap-8'>
    //         <li className='text-black border border-black hover:bg-slate-100 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 focus:outline-none'><NavLink to={"/v1/login"} className={({ isActive }) => isActive ? 'active-link' : ''}>Login</NavLink></li>
    //         <li className='text-black border border-black hover:bg-slate-100 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 focus:outline-none'><NavLink to="/v1/register" className={({ isActive }) => isActive ? 'active-link' : ''}>Signup</NavLink></li>
    //       </ul>
    //     }
    //   </div>

    // </nav>



    // new changes 
    <nav className="flex flex-wrap items-center py-4 px-4 md:px-16 justify-between custom-nav relative">

  {/* Logo */}
  <div className='flex justify-start items-center gap-6 w-auto'>
    <a className='text-xl md:text-3xl text-black font-bold' href='/'>ClothesBZ</a>
  </div>

  {variant === "default" &&
    <div className='flex flex-wrap items-center gap-6 md:gap-10 w-full md:w-auto mt-3 md:mt-0 justify-between'>
      <ul className='flex gap-4 md:gap-14 text-gray-600 hover:text-black overflow-x-auto whitespace-nowrap'>
        <li><NavLink to='/' className={({ isActive }) => isActive ? 'active-link' : ''}>Shop</NavLink></li>
        <li><NavLink to='/men' className={({ isActive }) => isActive ? 'active-link' : ''}>Men</NavLink></li>
        <li><NavLink to='/women' className={({ isActive }) => isActive ? 'active-link' : ''}>Women</NavLink></li>
        <li><NavLink to='/kids' className={({ isActive }) => isActive ? 'active-link' : ''}>Kids</NavLink></li>
      </ul>
    </div>
  }

  {/* Right icons */}
  <div className='flex items-center gap-3 md:gap-4 w-full md:w-auto mt-3 md:mt-0 justify-end'>

    {variant === "default" &&
      <ul className='flex gap-4 md:gap-8 items-center'>
        {/* <li><button><Wishlist /></button></li> */}
        <li><button title='profile' onClick={() => navigate('/account-details/profile')}><AccountIcon /></button></li>

        <li className="relative">
          <Link to='/cart-items' className='flex'>
            <CartIcon />
            {cartLength > 0 && (
              <div className='absolute -top-2 -right-2 inline-flex items-center justify-center h-5 w-5 bg-black text-white rounded-full text-xs'>
                {cartLength}
              </div>
            )}
          </Link>
        </li>

        <li><Link title='Contact-page' to="/contact-Page"><MdContactPhone /></Link></li>
      </ul>
    }

    {
      variant === "auth" &&
      <ul className='flex gap-4 md:gap-8'>
        <li className='text-black border border-black hover:bg-slate-100 rounded-lg text-sm px-4 py-2'>
          <NavLink to={"/v1/login"}>Login</NavLink>
        </li>
        <li className='text-black border border-black hover:bg-slate-100 rounded-lg text-sm px-4 py-2'>
          <NavLink to="/v1/register">Signup</NavLink>
        </li>
      </ul>
    }

  </div>

</nav>
  )
}

export default Navigation