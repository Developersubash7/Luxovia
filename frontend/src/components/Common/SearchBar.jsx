import React, { useState } from 'react'
import {useDispatch} from "react-redux"
import { useNavigate } from 'react-router-dom';
import { HiMagnifyingGlass, HiXMark } from "react-icons/hi2";
import { fetchProductsByFilters, setFilters }from '../../redux/productSlice';
const SearchBar = () => {
  const [searchTerm, setsearchTerm] = useState("");
  const [isOpen, setisOpen] = useState(false);
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const handleSearchToggle = () => {
    setisOpen(true);
  };

  const handleClose = () => {
    setisOpen(false);
    setsearchTerm(""); // optional: clear the input when closing
  };
  const handleSearch=(e)=>{
    e.preventDefault();
    console.log("Search Term: ", searchTerm)
    dispatch(setFilters({search:searchTerm}))
    dispatch(fetchProductsByFilters({search:searchTerm}))
    navigate(`/collections/all?search=${searchTerm}`)
    setisOpen(false)
  }
  return (
    <div
      className={`flex items-center justify-center w-full transition-all duration-300 
        ${isOpen ? "absolute top-0 left-0 w-full bg-white h-24 z-50" : "w-auto"}`}
    >
      {isOpen ? (
        <form className="relative flex items-center justify-center w-full" onSubmit={handleSearch}>
          <div className="relative w-1/2">
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setsearchTerm(e.target.value)}
              className="bg-gray-100 px-4 py-2 pl-2 pr-12 rounded-lg focus:outline-none placeholder:text-gray-700 w-full"
            />
            
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
            >
              <HiMagnifyingGlass className="h-6 w-6 " />
            </button>
          </div>
          {/* ✅ Close button works now */}
          <button
            type="button"
            onClick={handleClose}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
          >
            <HiXMark className="w-6 h-6 " />
          </button>
        </form>
      ) : (
        <button onClick={handleSearchToggle}>
          <HiMagnifyingGlass className="h-6 w-6 hover:text-gray-700 md:h-8 md:w-8" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
