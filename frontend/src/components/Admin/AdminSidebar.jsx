import React from 'react'
import { FaBoxOpen, FaClipboardList, FaStore, FaUser } from 'react-icons/fa6'
import { useDispatch } from 'react-redux';
import {logout} from "../../redux/authSlice"
import {clearCart} from "../../redux/cartSlice"
import { Link, NavLink, useNavigate } from 'react-router-dom'

const AdminSidebar = () => { 
    const nav= useNavigate();
    const dispatch=useDispatch()
    const handleLogOut =()=>{
       dispatch(logout())
       dispatch(clearCart())
        nav("/")
    }
    const handleDashboardNavigate=()=>{
      nav('/admin');
    }
  return (
    <div className='p-6'>
      <div className='mb-6'>
        <Link to="/admin" className="text-2xl font-medium" >
           Luxovia
        </Link>
      </div>
      <h2 className='text-xl font-medium mb-6 text-end cursor-pointer' onClick={handleDashboardNavigate}>Admin Dashboard</h2>
      <nav className='flex flex-col space-y-2'>
        <NavLink to='/admin/users' className={({isActive})=>
        isActive 
        ? "bg-gray-700 text-white py-3 px-4 rounded flex items-center space-x-2"
        :"text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2"
        }>
            <FaUser/>
            <span>Users</span>
        </NavLink>
        <NavLink to='/admin/products' className={({isActive})=>
        isActive 
        ? "bg-gray-700 text-white py-3 px-4 rounded flex items-center space-x-2"
        :"text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2"
        }>
            <FaBoxOpen/>
            <span>Products</span>
        </NavLink>
        <NavLink to='/admin/orders' className={({isActive})=>
        isActive 
        ? "bg-gray-700 text-white py-3 px-4 rounded flex items-center space-x-2"
        :"text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2"
        }>
            <FaClipboardList/>
            <span>Orders</span>
        </NavLink>
        <NavLink to='/' className={({isActive})=>
        isActive 
        ? "bg-gray-700 text-white py-3 px-4 rounded flex items-center space-x-2"
        :"text-gray-300 hover:bg-gray-700 hover:text-white py-3 px-4 rounded flex items-center space-x-2"
        }>
            <FaStore/>
            <span>Store</span>
        </NavLink>
        <div className='mt-6'>
            <button  onClick={handleLogOut} className='w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded flex items-center justify-center space-x-2 '> <span>Logout</span></button>
        </div>
      </nav>
    </div>
  )
}

export default AdminSidebar
