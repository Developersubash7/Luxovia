import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { setFilters } from "../../redux/productSlice";

const SortOptions = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();

  const handleSortChange = (e) => {
    const sortBy = e.target.value;

    // 1️⃣ Update URL
    const params = new URLSearchParams(searchParams);
    if (sortBy) params.set("sortBy", sortBy);
    else params.delete("sortBy");
    setSearchParams(params);

    // 2️⃣ Update Redux Filters (VERY IMPORTANT)
    dispatch(setFilters({ sortBy }));  
  };

  return (
    <div className="mb-4 px-2 flex items-center justify-end">
      <select
        onChange={handleSortChange}
        value={searchParams.get("sortBy") || ""}
        id="sort"
        className="border rounded-md focus:outline-none 
                 text-xs p-1
                 sm:text-sm sm:p-2
                 md:text-base md:p-3
                 lg:text-lg lg:p-3.5
                 leading-tight"
      >
        <option value="">Default</option>
        <option value="priceAsc">Price: Low to High</option>
        <option value="priceDesc">Price: High to Low</option>
        <option value="popularity">Popularity</option>
      </select>
    </div>
  );
};

export default SortOptions;
