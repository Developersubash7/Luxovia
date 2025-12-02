import React from "react";
import { FaShoppingBag, FaUndo, FaLock } from "react-icons/fa";

const FeaturedSession = () => {
  const sessions = [
    {
      icon: <FaShoppingBag className="text-3xl text-emerald-600 mb-2" />,
      title: "FREE INTERNATIONAL SHIPPING",
      desc: "On all orders over $100.00",
    },
    {
      icon: <FaUndo className="text-3xl text-emerald-600 mb-2" />,
      title: "4 DAYS RETURN",
      desc: "Money back guarantee",
    },
    {
      icon: <FaLock className="text-3xl text-emerald-600 mb-2" />,
      title: "SECURE CHECKOUT",
      desc: "100% secured checkout process",
    },
  ];

  return (
    <div className="w-full py-8 px-4 md:mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 md:gap-10 text-center">
        {sessions.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center bg-white rounded-2xl p-6 "
          >
            {item.icon}
            <h3 className=" text-sm md:text-md font-semibold text-gray-800 uppercase">
              {item.title}
            </h3>
            <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedSession;

