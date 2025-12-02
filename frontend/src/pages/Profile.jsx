import React from "react";
import MyOrderPage from "./MyOrderPage";
import {logout} from "../redux/authSlice"
import {clearCart} from "../redux/cartSlice"
import {useDispatch, useSelector} from "react-redux"
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Profile = () => {
  const{user}= useSelector((state)=> state.auth)
  const navigate= useNavigate();
  const dispatch=useDispatch();
  useEffect(()=>{
    if(!user){
      navigate("/login")
    }
  },[user,navigate])

  const handleLogout =()=>{
    dispatch(logout());
    dispatch(clearCart());
    navigate("/login");
  }
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-grow container mx-auto p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:space-x-6 space-y-6 md:space-y-0">
          {/* Left Section */}
          <div className="w-full md:w-1/3 lg:w-1/4 shadow-md rounded-lg p-6 bg-white">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">
              {user?.name}
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mb-4 break-words">
              {user?.email}
            </p>
            <button 
            onClick={handleLogout} 
            className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors">
              Logout
            </button>
          </div>

          {/* Right Section */}
          <div className="w-full md:w-2/3 lg:w-3/4">
            <MyOrderPage />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
