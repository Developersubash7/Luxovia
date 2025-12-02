import React from "react";
import { RiShoppingCartLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const ProductGrid2 = ({ products, loading, error }) => {
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="grid xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 p-4">
      {products.map((product) => (
        <div
          key={product._id}
          className="bg-white rounded-xl shadow-sm transition p-4 flex flex-col w-full"
        >
          {/* Image Wrapper with fixed aspect ratio to avoid layout jump */}
          <Link to={`/product/${product._id}`} className="relative group block">
            <div className="w-full aspect-[4/5] overflow-hidden rounded-md bg-gray-100">
              <img
                src={product.images[0]?.url}
                alt={product.images[0]?.altText || product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Hover Overlay */}
            <div className="absolute bottom-0 left-0 right-0 
              bg-black/10 backdrop-blur-sm text-white 
              p-5 rounded-b-md flex justify-center items-center 
              overflow-hidden opacity-0 group-hover:opacity-100 
              transition-opacity duration-300">
              <div className="relative flex items-center">
                <span className="mr-3 z-10">Get Yours</span>
                <span className="absolute left-0 z-0 group-hover:translate-x-20 transition-transform duration-700 ease-in-out">
                  <RiShoppingCartLine size={24} className="text-white" />
                </span>
              </div>
            </div>
          </Link>

          {/* Product Name */}
          <Link to={`/product/${product._id}`}>
            <h2 className="text-lg font-semibold mt-3 mb-1 hover:underline">
              {product.name}
            </h2>
          </Link>

          {/* Price */}
          <p className="text-gray-700 font-medium text-base">${product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid2;
