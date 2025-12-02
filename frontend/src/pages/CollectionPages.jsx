import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByFilters } from "../redux/productSlice";

import FilteredSideBar from "../components/Products/FilteredSideBar";
import SortOptions from "../components/Products/SortOptions";
import ProductGrid from "../components/Products/ProductGrid";

const CollectionPages = () => {
  const dispatch = useDispatch();

  // Get products + filters from Redux store
  const { products, loading, filters } = useSelector((state) => state.product);

  const sidebarRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSideBar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleClickOutside = (e) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      setIsSidebarOpen(false);
    }
  };

  // Close sidebar on outside click
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Auto-fetch products whenever filters change
  useEffect(() => {
    dispatch(fetchProductsByFilters(filters));
  }, [filters, dispatch]);

  return (
    <div className="flex flex-col lg:flex-row">
      {/* Mobile Filter Button */}
      <button
        onClick={toggleSideBar}
        className="lg:hidden border p-2 flex justify-center items-center"
      >
        <FaFilter className="mr-2" /> Filters
      </button>

      {/* Filter Sidebar */}
      <div
        ref={sidebarRef}
        className={`${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0`}
      >
        <FilteredSideBar />
      </div>

      {/* Right Side */}
      <div className="p-4 flex-grow">
        <h2 className="text-2xl uppercase mb-4">All Collection</h2>

        {/* Sort Options */}
        <SortOptions />

        {/* Products */}
        {loading ? (
          <p className="text-center mt-10 text-lg">Loading products…</p>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  );
};

export default CollectionPages;
