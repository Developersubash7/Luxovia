import React from 'react'
import { FaMeta, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { MdCall } from "react-icons/md";
const Footer = () => {
    return (
        <footer className='border-t py-12'>
            <div className='container mx-auto grid grid-cols-1 md:grid-cols-4 gap-9 px-12 lg:px-8 '>
                <div>
                    <h3 className='text-lg text-gray-900 mb-4'>Newsletter</h3>
                    <p className='text-gray-800 mb-4'>
                        Be thefirst to hear new products, exclusive events, and online ofers.
                    </p>
                    <p>Sign up and get 10% off our first order.</p>
                    {/* Newletter form */}
                    <form className='flex border border-gray-400 rounded mt-4'>
                        <input type="email"
                            placeholder='Enter our email'
                            className='w-full p-3  transition-all focus:outline-none' required />
                            <button type='submit' className='bg-black text-white px-3 rounded-r-md  text-sm rounded-r-red hover:bg-gray-600 '>Subscribe</button>
                    </form>
                </div>
                <div>
                    <h3 className='text-lg text-gray-900 mb-4'>Shop</h3>
                    <ul className='space-y-3 text-gray-700'>
                        <li><a href="#">Men's Top Wear</a></li>
                        <li><a href="#">Women's Top Wear</a></li>
                        <li><a href="#">Men's Bottom Wear</a></li>
                        <li><a href="#">Women's Bottom Wear</a></li>
                    </ul>

                </div>
                <div>
                    <h3 className='text-lg text-gray-900 mb-4'>Support</h3>
                    <ul className='space-y-3 text-gray-700'>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Features</a></li>
                    </ul>                  
                </div>
                <div>
                  <h3 className='text-lg text-gray-900 '>Follow Us</h3>
                  <div className='flex items-center space-x-4 mt-4'>
                        <a href="#" className='hover:text-gray-300'><FaMeta className="h-5 w-5"/></a>
                        <a href="#" className='hover:text-gray-300'><FaInstagram className="h-5 w-5"/></a>
                        <a href="#" className='hover:text-gray-300'><FaXTwitter className="h-5 w-5"/></a>
                   </div>
                   <p className='mt-5'>CallUs</p>
                   <div className='flex gap-1 mt-4'>
                    <MdCall size={24} />
                    <a href="tel:+917550398267" className='hover:text-gray-300'>+91-7550396267</a>
                   </div>
              
                </div>
            </div>
            <div className='container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6'>
                <p className='text-gray-500 text-sm tracking-tighter text-center'>&copy;  2025, CodesShip, All Rights</p>
            </div>
        </footer>

    )
}

export default Footer
