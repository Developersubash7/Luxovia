import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { fetchProductsByDetails, fetchSimilarProducts } from '../../redux/productSlice';
import { addToCart } from '../../redux/cartSlice';
import ProductGrid from '../Products/ProductGrid';

const ProductDetails = ({ productId }) => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedProduct, loading, error, similarProducts } = useSelector((state) => state.product);
  const { user, guestId } = useSelector((state) => state.auth);

  const [mainImage, setMainImage] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  const productFetchId = productId || id;

  // Fetch product details
  useEffect(() => {
    if (productFetchId) {
      dispatch(fetchProductsByDetails(productFetchId));
      dispatch(fetchSimilarProducts({ id: productFetchId }));
    }
    console.log("userId",user)
  }, [dispatch, productFetchId]);

  // Update main image after product loads
  useEffect(() => {
    if (selectedProduct?.images?.length > 0) {
      setMainImage(selectedProduct.images[0].url);
    }
  }, [selectedProduct]);

  // ✅ Corrected quantity logic
  const handleQuantityChange = (action) => {
    if (action === "plus") setQuantity((prev) => prev + 1);
    if (action === "minus" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  // ✅ Fixed missing early return & user ref
  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      toast.error("Please select a size and color", { duration: 1000 });
      return;
    }
    setIsButtonDisabled(true);
  
    dispatch(
      addToCart({
        productId: productFetchId,
        quantity,
        size: selectedSize,
        color: selectedColor,
        guestId,
        user,
      })
    )
      .then(() => {
        toast.success("Product added to the cart", { duration: 1000 });
      })
      .finally(() => {
        setIsButtonDisabled(false);
      });
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="px-6">
      {selectedProduct && (
        <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg">
          <div className="flex flex-col md:flex-row">
            {/* Left Thumbnails */}
            <div className="hidden md:flex flex-col space-y-4 mr-6">
              {selectedProduct?.images?.map((image, index) => (
                <img
                  key={index}
                  onClick={() => setMainImage(image.url)}
                  src={image.url}
                  alt={image.altText || selectedProduct.name}
                  className="w-20 h-20 object-fill rounded-lg cursor-pointer border"
                />
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1">
              <div className="mb-4">
                {mainImage ? (
                  <img
                    src={mainImage}
                    alt={selectedProduct.name}
                    className="md:w-full xs:max-h-[300px] sm:max-h-[500px] xs:h-[200px] h-auto object-fill rounded-lg"
                  />
                ) : (
                  <div className="w-full h-[300px] bg-gray-100 rounded-lg" />
                )}
              </div>
            </div>

            {/* Mobile Thumbnails */}
            <div className="md:hidden flex space-x-4 mb-4">
              {selectedProduct?.images?.map((image, index) => (
                <img
                  key={index}
                  src={image.url}
                  alt={image.altText || selectedProduct.name}
                  className="w-20 h-20 object-fill rounded-lg cursor-pointer border"
                  onClick={() => setMainImage(image.url)}
                />
              ))}
            </div>

            {/* Right Side */}
            <div className="md:w-1/2 md:ml-10">
              <h1 className="text-2xl md:text-3xl font-semibold mb-2">
                {selectedProduct.name}
              </h1>

              {/* Price */}
              <div className="flex gap-3">
                {selectedProduct.originalPrice && (
                  <p className="text-lg text-gray-600 mb-1 line-through">
                    ${selectedProduct.originalPrice}
                  </p>
                )}
                <p className="text-xl text-gray-800 font-bold mb-2">
                  ${selectedProduct.price}
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-4">{selectedProduct.des}</p>

              {/* Colors */}
              <div className="mb-4 flex items-center gap-3">
                <p className="text-gray-700">Color:</p>
                <div className="flex gap-2 md:mt-2">
                  {selectedProduct?.colors?.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border ${selectedColor === color
                        ? "border-4 border-black"
                        : "border-gray-300"
                        }`}
                      style={{
                        backgroundColor: color.toLowerCase(),
                        filter: "brightness(0.9)",
                      }}
                    ></button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-4 flex items-center gap-3">
                <p className="text-gray-700">Size:</p>
                <div className="flex gap-2 mt-2">
                  {selectedProduct?.sizes?.map((size) => (
                    <button
                      onClick={() => setSelectedSize(size)}
                      key={size}
                      className={`px-4 py-2 rounded border ${selectedSize === size
                        ? "bg-black text-white"
                        : ""
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-4 flex items-center gap-3">
                <p className="text-gray-700">Quantity:</p>
                <div className="flex items-center space-x-4 mt-2">
                  <button
                    className="px-2 p-1 bg-gray-200 rounded text-lg"
                    onClick={() => handleQuantityChange("minus")}
                  >
                    -
                  </button>
                  <span className="text-lg">{quantity}</span>
                  <button
                    className="px-2 p-1 bg-gray-200 rounded text-lg"
                    onClick={() => handleQuantityChange("plus")}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                disabled={isButtonDisabled}
                className={`bg-black text-white py-2 px-6 rounded w-full md:w-3/4 mb-4 uppercase hover:bg-gray-800 ${isButtonDisabled
                  ? "cursor-not-allowed opacity-50"
                  : ""
                  }`}
              >
                {isButtonDisabled ? "Adding..." : "Add to Cart"}
              </button>

              {/* Characteristics */}
              <div className="md:mt-5 text-gray-700">
                <h3 className="text-xl font-bold mb-4">Characteristics:</h3>
                <table className="w-full text-left text-sm text-gray-600">
                  <tbody>
                    <tr>
                      <td className="py-1 font-bold uppercase">Brand</td>
                      <td className="py-1">{selectedProduct.brand}</td>
                    </tr>
                    <tr>
                      <td className="py-1 font-bold uppercase">Material</td>
                      <td className="py-1">{selectedProduct.material}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Similar Products */}
          <div className="mt-20">
            <h2 className="text-3xl text-center font-bold mb-4">You May Also Like</h2>
            <ProductGrid products={similarProducts} loading={loading} error={error} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;

