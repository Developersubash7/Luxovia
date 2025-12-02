// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate, useParams } from 'react-router-dom';
// import { fetchProductsByDetails } from '../../redux/productSlice';
// import axios from 'axios';
// import { updateProduct } from '../../redux/adminProductSlice';

// const EditProductPage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const { selectedProduct, loading, error } = useSelector((state) => state.product)
//   const [productData, setProductData] = useState({
//     name: "",
//     description: "",
//     price: 0,
//     sku: "",
//     category: "",
//     brand: "",
//     sizes: [],
//     colors: [],
//     collections: "",
//     material: "",
//     gender: "",
//     images: [],
//     countInStock: 0,
//   });
//   const [uploading, setUploading] = useState(false) // Image uploading state
//   useEffect(() => {
//     if (id) {
//       dispatch(fetchProductsByDetails(id));
//     }
//   }, [dispatch, id])

//   useEffect(() => {
//     if (selectedProduct) {
//       setProductData(selectedProduct);
//     }
//   }, [selectedProduct])

//   // Minimal addition: keep track of the uploaded file so handleSubmit can access it
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setProductData((prevData) => ({ ...prevData, [name]: value }));
//   };

//   const handleImageUpload = async (e) => {
//     const file = e.target.files[0];
//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       setUploading(true);
//       // const { data } = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/upload`, formData, { headers: { "Content-Type": "multipart/form-data" }, });
//       const { data } = await axios.post(
//         `${import.meta.env.VITE_BACKEND_URL}/api/upload`,
//         formData
//         // no headers: let axios/browser set Content-Type with boundary automatically
//       );

//       setProductData((prevData) => ({
//         ...prevData,
//         images: [...prevData.images, { url: data.imageUrl, altText: "" }],
//       }))
//       setUploading(false)
//     }
//     catch (error) {
//       console.error(error)
//       setUploading(false);
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(updateProduct({ id, productData }));
//     navigate("/admin/products");
//   };

//   if (loading) return <p>Loading...</p>
//   if (error) return <p>Error: {error}</p>
//   return (
//     <div className='max-w-5xl mx-auto p-6 shadow-md rounded-md'>
//       <h2 className='text-3xl font-bold mb-6'>Edit Product</h2>
//       <form onSubmit={handleSubmit}>
//         {/* Product Name */}
//         <div className='mb-6'>
//           <label className='block font-semibold mb-2'>Product Name</label>
//           <input
//             type="text"
//             name='name'
//             value={productData.name}
//             onChange={handleChange}
//             className='w-full border border-gray-300 rounded-md p-2'
//             required
//           />
//         </div>

//         {/* Description */}
//         <div className='mb-6'>
//           <label className='block font-semibold mb-2'>Description</label>
//           <textarea
//             name="description"
//             value={productData.description}
//             className='w-full border border-gray-300 rounded-md p-2'
//             rows={4}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         {/* Price */}
//         <div className='mb-6'>
//           <label className='block font-semibold mb-2'>Price</label>
//           <input
//             type="number"
//             name='price'
//             value={productData.price}
//             onChange={handleChange}
//             className='w-full border border-gray-300 rounded-md p-2'
//           />
//         </div>

//         {/* Count In stack */}
//         <div className='mb-6'>
//           <label className='block font-semibold mb-2'>Count in Stack</label>
//           <input
//             type="number"
//             name='countInStock'
//             value={productData.countInStock}
//             onChange={handleChange}
//             className='w-full border border-gray-300 rounded-md p-2'
//           />
//         </div>

//         {/* SKU */}
//         <div className='mb-6'>
//           <label className='block font-semibold mb-2'>SKU</label>
//           <input
//             type="text"
//             name='sku'
//             value={productData.sku}
//             onChange={handleChange}
//             className='w-full border border-gray-300 rounded-md p-2'
//           />
//         </div>

//         {/* Sizes */}
//         <div className='mb-6'>
//           <label className='block font-semibold mb-2'>Sizes (commo-separated)</label>
//           <input
//             type="text"
//             name='sizes'
//             value={productData.sizes.join(",")}
//             onChange={(e) =>
//               setProductData({
//                 ...productData,
//                 sizes: e.target.value.split(",").map((size) => size.trim()),
//               })
//             }
//             className='w-full border border-gray-300 rounded-md p-2'
//           />
//         </div>

//         {/* Colors */}
//         <div className='mb-6'>
//           <label className='block font-semibold mb-2'>Colors (commo-separated)</label>
//           <input
//             type="text"
//             name='colors'
//             value={productData.colors.join(",")}
//             onChange={(e) =>
//               setProductData({
//                 ...productData,
//                 colors: e.target.value.split(",").map((color) => color.trim()),
//               })
//             }
//             className='w-full border border-gray-300 rounded-md p-2'
//           />
//         </div>

//         {/* Image Upload  */}
//         <div className='mb-6'>
//           <label className='block font-semibold mb-2'>Upload Image</label>
//           <input type="file" onChange={handleImageUpload} />
//           <div className='flex gap-4 mt-4'>
//             {productData.images.map((image, index) => (
//               <div key={index}>
//                 <img src={image.url} alt={image.altText || "Product Image"} className='w-20 h-20 object-cover rounded-md shadow-md' />
//               </div>
//             ))}
//           </div>
//         </div>

//         <button type='submit' className='w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition-colors'>Update Product</button>
//       </form>
//     </div>
//   );
// };

// export default EditProductPage;




// client/src/pages/admin/EditProductPage.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchProductsByDetails } from "../../redux/productSlice";
import axios from "axios";
import { updateProduct } from "../../redux/adminProductSlice";

const EditProductPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { selectedProduct, loading, error } = useSelector((state) => state.product);

  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: 0,
    sku: "",
    category: "",
    brand: "",
    sizes: [],
    colors: [],
    collections: "",
    material: "",
    gender: "",
    images: [],
    countInStock: 0,
  });

  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductsByDetails(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedProduct) {
      // if selectedProduct has sizes/colors as arrays already, fine; otherwise try to normalize
      setProductData({
        ...productData,
        ...selectedProduct,
        sizes: Array.isArray(selectedProduct.sizes) ? selectedProduct.sizes : (selectedProduct.sizes || "").split(",").map(s=>s.trim()).filter(Boolean),
        colors: Array.isArray(selectedProduct.colors) ? selectedProduct.colors : (selectedProduct.colors || "").split(",").map(c=>c.trim()).filter(Boolean),
        images: selectedProduct.images || [],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);

    try {
      setUploading(true);
      const { data } = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/upload`, formData, {
        // do NOT set Content-Type manually; browser will set it including the boundary
        timeout: 60000,
      });

      if (data?.imageUrl) {
        setProductData((prevData) => ({
          ...prevData,
          images: [...(prevData.images || []), { url: data.imageUrl, altText: file.name }],
        }));
      } else {
        console.error("Upload response did not contain imageUrl:", data);
      }
    } catch (error) {
      console.error("Image upload failed:", error);
      // Optionally notify the user with toast/snackbar
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Optionally validate fields here
    dispatch(updateProduct({ id, productData }));
    navigate("/admin/products");
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 shadow-md rounded-md">
      <h2 className="text-3xl font-bold mb-6">Edit Product</h2>
      <form onSubmit={handleSubmit}>
        {/* Product Name */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Product Name</label>
          <input
            type="text"
            name="name"
            value={productData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
            required
          />
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Description</label>
          <textarea
            name="description"
            value={productData.description}
            className="w-full border border-gray-300 rounded-md p-2"
            rows={4}
            onChange={handleChange}
            required
          />
        </div>

        {/* Price */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Price</label>
          <input
            type="number"
            name="price"
            value={productData.price}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* Count In stock */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Count in Stock</label>
          <input
            type="number"
            name="countInStock"
            value={productData.countInStock}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* SKU */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">SKU</label>
          <input
            type="text"
            name="sku"
            value={productData.sku}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* Sizes */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Sizes (comma-separated)</label>
          <input
            type="text"
            name="sizes"
            value={(productData.sizes || []).join(",")}
            onChange={(e) =>
              setProductData({
                ...productData,
                sizes: e.target.value.split(",").map((size) => size.trim()).filter(Boolean),
              })
            }
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* Colors */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Colors (comma-separated)</label>
          <input
            type="text"
            name="colors"
            value={(productData.colors || []).join(",")}
            onChange={(e) =>
              setProductData({
                ...productData,
                colors: e.target.value.split(",").map((color) => color.trim()).filter(Boolean),
              })
            }
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        {/* Image Upload */}
        <div className="mb-6">
          <label className="block font-semibold mb-2">Upload Image</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          {uploading && <p className="text-sm mt-2">Uploading image...</p>}
          <div className="flex gap-4 mt-4">
            {(productData.images || []).map((image, index) => (
              <div key={index}>
                <img
                  src={image.url}
                  alt={image.altText || "Product Image"}
                  className="w-20 h-20 object-cover rounded-md shadow-md"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition-colors"
        >
          Update Product
        </button>
      </form>
    </div>
  );
};

export default EditProductPage;
