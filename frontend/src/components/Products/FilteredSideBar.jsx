// import React, { useEffect, useState } from 'react'
// import { useNavigate, useSearchParams } from 'react-router-dom'

// const FilteredSideBar = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const navigate = useNavigate();

//   const [filters, setFilters] = useState({
//     category: "",
//     gender: "",
//     color: "",
//     size: [],
//     material: [],
//     brand: [],
//     minPrice: 0,
//     maxPrice: 100,
//   });

//   const [priceRange, setPriceRange] = useState([0, 100]);

//   // Filter options
//   const category = ["Top Wear", "Bottom Wear"];
//   const colors = [
//     "Red", "Blue", "Black", "Green", "Yellow",
//     "Gray", "White", "Pink", "Beige", "Navy"
//   ];
//   const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
//   const materials = [
//     "Cotton", "Wool", "Denim", "Polyster",
//     "Silk", "Linen", "Viscose", "Fleece",
//   ];
//   const brands = [
//     "Urban Threads", "Modern Fit", "Street Style",
//     "Beach Breeze", "Fashionista", "ChicStyle",
//   ];
//   const genders = ["Men", "Women"];

//   // ✅ Sync state from URL on refresh
//   useEffect(() => {
//     const params = Object.fromEntries([...searchParams]);
//     // console.log("Search Params",Object.fromEntries([...searchParams]))

//     setFilters({
//       category: params.category || "",
//       gender: params.gender || "",
//       color: params.color || "",
//       size: params.size ? params.size.split(",") : [],
//       material: params.material ? params.material.split(",") : [],
//       brand: params.brand ? params.brand.split(",") : [],
//       minPrice: params.minPrice ? Number(params.minPrice) : 0,
//       maxPrice: params.maxPrice ? Number(params.maxPrice) : 100,
//     });

//     setPriceRange([0, params.maxPrice ? Number(params.maxPrice) : 100]);
//   }, [searchParams]);

//   // ✅ Handle filter changes
//   const handleFilterChange = (e) => {
//     const { name, value, checked, type } = e.target;
//     let newFilters = { ...filters };

//     if (type === "checkbox") {
//       if (checked) {
//         newFilters[name] = [...(newFilters[name] || []), value];
//       } else {
//         newFilters[name] = newFilters[name].filter((item) => item !== value);
//       }
//     } else {
//       newFilters[name] = value;
//     }
//     // console.log(newFilters)
//     setFilters(newFilters);
//     updateURLParams(newFilters);
//   };

//   // ✅ Update URL with filters
//   const updateURLParams = (newFilters) => {
//     const params = new URLSearchParams();

//     Object.keys(newFilters).forEach((key) => {
//       if (Array.isArray(newFilters[key]) && newFilters[key].length > 0) {
//         params.append(key, newFilters[key].join(","));
//       } else if (newFilters[key]) {
//         params.append(key, newFilters[key]);
//       }
//     });
    
//     setSearchParams(params);
//     navigate(`?${params.toString()}`);
//   };

//   // ✅ Handle price slider change
//   const handlePriceChange = (e) => {
//     const newPrice = Number(e.target.value);
//     setPriceRange([0, newPrice]);

//     const newFilters = { ...filters, minPrice: 0, maxPrice: newPrice };
//     setFilters(newFilters);
//     updateURLParams(newFilters);
//   };

//   return (
//     <div className="p-4">
//       <h3 className="text-xl font-medium text-gray-800 mb-4">Filter</h3>

//       {/* Category Filter */}
//       <div className="mb-6">
//         <label className="block text-gray-600 font-medium mb-2">Category</label>
//         {category.map((cat) => (
//           <div key={cat} className="flex items-center mb-1">
//             <input
//               type="radio"
//               name="category"
//               value={cat}
//               onChange={handleFilterChange}
//               checked={filters.category === cat}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700 font-medium">{cat}</span>
//           </div>
//         ))}
//       </div>

//       {/* Gender Filter */}
//       <div className="mb-6">
//         <label className="block text-gray-600 font-medium mb-2">Genders</label>
//         {genders.map((gender) => (
//           <div key={gender} className="flex items-center mb-1">
//             <input
//               type="radio"
//               name="gender"
//               value={gender}
//               onChange={handleFilterChange}
//               checked={filters.gender === gender}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700 font-medium">{gender}</span>
//           </div>
//         ))}
//       </div>

//       {/* Colors Filter */}
//       <div className="mb-6">
//         <label className="text-gray-600 font-medium mb-2">Color</label>
//         <div className="flex flex-wrap gap-2">
//           {colors.map((color) => (
//             <button
//               key={color}
//               value={color}
//               name="color"
//               type="button"
//               onClick={(e) =>
//                 handleFilterChange({
//                   target: { name: "color", value: color, type: "text" },
//                 })
//               }
//               className={`w-8 h-8 rounded-full border cursor-pointer transition ${
//                 filters.color === color
//                   ? "border-4 border-black scale-110"
//                   : "border-gray-300"
//               }`}
//               style={{ backgroundColor: color.toLowerCase() }}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Material Filter */}
//       <div className="mb-6">
//         <label className="text-gray-600 font-medium mb-2">Materials</label>
//         {materials.map((material) => (
//           <div key={material} className="flex items-center mb-1">
//             <input
//               type="checkbox"
//               name="material"
//               value={material}
//               onChange={handleFilterChange}
//               checked={filters.material.includes(material)}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700">{material}</span>
//           </div>
//         ))}
//       </div>

//       {/* Size Filter */}
//       <div className="mb-6">
//         <label className="text-gray-600 font-medium mb-2">Size</label>
//         {sizes.map((size) => (
//           <div key={size} className="flex items-center mb-1">
//             <input
//               type="checkbox"
//               name="size"
//               value={size}
//               onChange={handleFilterChange}
//               checked={filters.size.includes(size)}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700">{size}</span>
//           </div>
//         ))}
//       </div>

//       {/* Brand Filter */}
//       <div className="mb-6">
//         <label className="text-gray-600 font-medium mb-2">Brands</label>
//         {brands.map((brand) => (
//           <div key={brand} className="flex items-center mb-1">
//             <input
//               type="checkbox"
//               name="brand"
//               value={brand}
//               onChange={handleFilterChange}
//               checked={filters.brand.includes(brand)}
//               className="mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300"
//             />
//             <span className="text-gray-700">{brand}</span>
//           </div>
//         ))}
//       </div>

//       {/* Price Range Filter */}
//       <div className="mb-8">
//         <label className="block text-gray-600 font-medium mb-2">Price Range</label>
//         <input
//           type="range"
//           name="maxPrice"
//           min={0}
//           max={100}
//           value={priceRange[1]}
//           onChange={handlePriceChange}
//           className="w-full h-2 bg-gray-300 rounded-lg appearance-auto cursor-pointer"
//         />
//         <div className="w-full flex justify-between text-gray-600 mt-2">
//           <span>$0</span>
//           <span>${Math.floor(priceRange[1] / 2)}</span>
//           <span>$100</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FilteredSideBar;
import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../../redux/productSlice";

const FilteredSideBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✔ Get filters from Redux store
  const { filters } = useSelector((state) => state.product);

  const [priceRange, setPriceRange] = useState([0, filters.maxPrice || 100]);

  // Filter Options
  const category = ["Top Wear", "Bottom Wear"];
  const colors = [
    "Red", "Blue", "Black", "Green", "Yellow",
    "Gray", "White", "Pink", "Beige", "Navy",
  ];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const materials = [
    "Cotton", "Wool", "Denim", "Polyster",
    "Silk", "Linen", "Viscose", "Fleece",
  ];
  const brands = [
    "Urban Threads", "Modern Fit", "Street Style",
    "Beach Breeze", "Fashionista", "ChicStyle",
  ];
  const genders = ["Men", "Women"];

  // ✔ Sync Redux filters when page refreshes
  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);

    dispatch(
      setFilters({
        category: params.category || "",
        gender: params.gender || "",
        color: params.color || "",
        size: params.size ? params.size.split(",") : [],
        material: params.material ? params.material.split(",") : [],
        brand: params.brand ? params.brand.split(",") : [],
        minPrice: params.minPrice ? Number(params.minPrice) : 0,
        maxPrice: params.maxPrice ? Number(params.maxPrice) : 100,
      })
    );

    setPriceRange([0, params.maxPrice ? Number(params.maxPrice) : 100]);
  }, []);

  // ✔ Update both Redux + URL
  const updateURLParams = (newFilters) => {
    const params = new URLSearchParams();

    Object.keys(newFilters).forEach((key) => {
      if (Array.isArray(newFilters[key]) && newFilters[key].length > 0) {
        params.set(key, newFilters[key].join(","));
      } else if (newFilters[key]) {
        params.set(key, newFilters[key]);
      }
    });

    setSearchParams(params);
    navigate(`?${params.toString()}`);
  };

  // ✔ Handle Checkboxes / Radio / Buttons
  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;
    let updated = { ...filters };

    if (type === "checkbox") {
      if (checked) {
        updated[name] = [...updated[name], value];
      } else {
        updated[name] = updated[name].filter((item) => item !== value);
      }
    } else {
      updated[name] = value;
    }

    dispatch(setFilters(updated));
    updateURLParams(updated);
  };

  // ✔ Price Slider
  const handlePriceChange = (e) => {
    const newPrice = Number(e.target.value);

    setPriceRange([0, newPrice]);

    const updated = { ...filters, minPrice: 0, maxPrice: newPrice };

    dispatch(setFilters(updated));
    updateURLParams(updated);
  };

  return (
    <div className="p-4">
      <h3 className="text-xl font-medium text-gray-800 mb-4">Filter</h3>

      {/* Category */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">Category</label>
        {category.map((cat) => (
          <div key={cat} className="flex items-center mb-1">
            <input
              type="radio"
              name="category"
              value={cat}
              checked={filters.category === cat}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />
            <span>{cat}</span>
          </div>
        ))}
      </div>

      {/* Gender */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">Gender</label>
        {genders.map((gender) => (
          <div key={gender} className="flex items-center mb-1">
            <input
              type="radio"
              name="gender"
              value={gender}
              checked={filters.gender === gender}
              onChange={handleFilterChange}
              className="mr-2 h-4 w-4"
            />
            <span>{gender}</span>
          </div>
        ))}
      </div>

      {/* Colors */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">Color</label>

        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              className={`w-8 h-8 rounded-full border ${
                filters.color === color ? "border-4 border-black" : "border-gray-300"
              }`}
              style={{ backgroundColor: color.toLowerCase() }}
              onClick={() =>
                handleFilterChange({
                  target: { name: "color", value: color, type: "text" },
                })
              }
            />
          ))}
        </div>
      </div>

      {/* Materials */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">Materials</label>
        {materials.map((mat) => (
          <div key={mat} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="material"
              value={mat}
              checked={filters.material.includes(mat)}
              onChange={handleFilterChange}
            />
            <span className="ml-2">{mat}</span>
          </div>
        ))}
      </div>

      {/* Sizes */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">Size</label>
        {sizes.map((size) => (
          <div key={size} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="size"
              value={size}
              checked={filters.size.includes(size)}
              onChange={handleFilterChange}
            />
            <span className="ml-2">{size}</span>
          </div>
        ))}
      </div>

      {/* Brands */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">Brands</label>
        {brands.map((brand) => (
          <div key={brand} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="brand"
              value={brand}
              checked={filters.brand.includes(brand)}
              onChange={handleFilterChange}
            />
            <span className="ml-2">{brand}</span>
          </div>
        ))}
      </div>

      {/* Price Slider */}
      <div className="mb-8">
        <label className="block text-gray-600 font-medium mb-2">Price</label>

        <input
          type="range"
          min={0}
          max={100}
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="w-full"
        />

        <div className="flex justify-between text-gray-600 mt-2">
          <span>$0</span>
          <span>${filters.maxPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default FilteredSideBar;
