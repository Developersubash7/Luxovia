import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from './SearchBar';
import { IoMdClose } from "react-icons/io";
import { HiOutlineUser, HiOutlineShoppingBag, HiBars3BottomRight } from "react-icons/hi2";
import CartDrawer from '../Layout/CartDrawer';
import { useSelector } from 'react-redux';


const Navbar = () => {
  const [drawerOpen, setdrawerOpen] = useState(false);
  const [navdrawerOpen, setnavdrawerOpen] = useState(false);
  const { cart } = useSelector((state) => state.cart);
  const {user}=useSelector((state)=> state.auth)
  const cartItemCount = cart?.products?.reduce((total, product) => total + product.quantity, 0) || 0;

  const togglenavDrawer = () => {
    setnavdrawerOpen(!navdrawerOpen)
  }
  const togglecartDrawer = () => {
    setdrawerOpen(!drawerOpen)
  }
  return (
    <div>
      <nav className='container mx-auto flex items-center justify-between py-4 px-6 md:px-8'>
        <div>
          <Link to='/' className='text-xl font-medium md:text-3xl'>Luxovia</Link>
        </div>
        <div className='hidden md:flex space-x-6 '>
          <Link to={`collections/all?size=&gender=Men`} className='nav-links'>Men</Link>
          <Link to={`collections/all?size=&gender=Women`} className='nav-links'>women</Link>
          <Link to={`collections/all?size=&category=Top+Wear`} className='nav-links'>top wear</Link>
          <Link to={`collections/all?size=&category=Bottom+Wear`} className='nav-links'>bottom wear</Link>
        </div>
        <div className='flex space-x-4 items-center'>
          {user && user.role === "admin" && (
            <Link to='/admin' className='block bg-black py-1.5 px-3 rounded text-white text-sm'>Admin</Link>
          )}
          <Link to='/profile' className='hover:text-black'><HiOutlineUser className='h-6 w-6 md:h-8 md:w-8' /></Link>
          <button className='relative hover:text-black' onClick={togglecartDrawer}>
            <HiOutlineShoppingBag className='h-6 w-6 md:h-8 md:w-8 cursor-pointer' />
            {cartItemCount > 0 && (
              <span className='absolute -top-1 rabbit-red text-white text-xs rounded-full px-2 py-0.5'>
                {cartItemCount}
              </span>
            )}
          </button>
          <div className='flex items-center'><SearchBar /></div>
          <button onClick={togglenavDrawer} className='md:hidden'>
            <HiBars3BottomRight className='h-6 w-6 text-gray-700 md:h-8 md:w-8 cursor-pointer' />
          </button>
        </div>
      </nav>
      <CartDrawer drawerOpen={drawerOpen} togglecartDrawer={togglecartDrawer} />
      {/* Mobile Navigation */}
      <div className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${navdrawerOpen ? "translate-x-0" : "-translate-x-full"} `}>
        <div className='flex justify-end p-4'>
          <button onClick={togglenavDrawer}>
            <IoMdClose className="w-6 h-6 text-gray-700 cursor-pointer" />
          </button>
        </div>
        <div className='p-4'>
          <h2 className='text-xl font-semibold mb-4 border-b-2 pb-1 w-[40px]'>Menu</h2>
          <nav className='space-y-4'>
            <Link to={`collections/all?size=&gender=Men`} onClick={togglenavDrawer} className='block text-gray-600 hover:text-black'>Men</Link>
            <Link to={`collections/all?size=&gender=Women`} onClick={togglenavDrawer} className='block text-gray-600 hover:text-black'>Women</Link>
            <Link to={`collections/all?size=&category=Top+Wear`} onClick={togglenavDrawer} className='block text-gray-600 hover:text-black'>Topwear</Link>
            <Link to={`collections/all?size=&category=Bottom+Wear`} onClick={togglenavDrawer} className='block text-gray-600 hover:text-black'>Bottomwear</Link>
          </nav>
        </div>
      </div>
    </div>
  )
}

export default Navbar
