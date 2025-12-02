import React from 'react';
import CartContent from '../Cart/CartContent';
import { IoMdClose } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const CartDrawer = ({ togglecartDrawer, drawerOpen }) => {
  const nav = useNavigate();
  const { user, guestId } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);
  console.log("From Cart", cart)
  console.log("From User", user)
  const userId = user ? user._id : null;

  const handleCheckout = () => {
    if (user) {
      nav('/checkout');
    } else {
      nav('/login?redirect=checkout');
    }
    togglecartDrawer();
  };

  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-[30rem] h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${
        drawerOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Close Button */}
      <div className="flex justify-end p-4">
        <button onClick={togglecartDrawer}>
          <IoMdClose className="w-6 h-6 text-gray-600 hover:text-gray-800" />
        </button>
      </div>

      {/* Cart Items */}
      <div className="flex-grow p-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Your Cart</h2>

        {cart && cart?.products?.length > 0 ? (
          <CartContent cart={cart} user={userId} guestId={guestId} />
        ) : (
          <p>Your cart is empty.</p>
        )}
      </div>

      {/* Checkout Section */}
      <div className="p-4 bg-white sticky bottom-0">
        {cart && cart?.products?.length > 0 && (
          <button
            onClick={handleCheckout}
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Checkout
          </button>
        )}
        <p className="text-xs tracking-tighter text-gray-500 mt-2 text-center">
          Shipping, Taxes, and discount codes calculated at checkout.
        </p>
      </div>
    </div>
  );
};

export default CartDrawer;
