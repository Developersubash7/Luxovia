import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // ✅ import Link

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }, // stagger effect for grid
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ProductGrid = ({ products }) => {
  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {products.map((product) => (
        <motion.div
          key={product._id}
          className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4 flex flex-col"
          variants={cardVariants}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {/* ✅ Image now navigates */}
          <Link to={`/product/${product._id}`}>
            <motion.img
              src={product.images[0]?.url}
              alt={product.images[0]?.altText || product.name}
              className="xs:w-3/4 sm:w-full h-40 sm:h-60 md:h-72 object-top md:object-cover rounded-lg sm:mb-4 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </Link>

          <h2 className="text-sm sm:text-lg font-semibold mb-1 truncate">
            {product.name}
          </h2>
          <p className="text-gray-700 font-medium text-sm md:text-base">
            ${product.price}
          </p>

          {/* ✅ Button also navigates */}
          <Link to={`/product/${product._id}`}>
            <motion.button
              className="mt-2 sm:mt-4 bg-black text-white py-2 px-2 sm:py-2 sm:px-4 rounded-lg text-xs sm:text-base hover:bg-gray-800 cursor-pointer w-full"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Details
            </motion.button>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ProductGrid;
