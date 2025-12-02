import React, { useEffect } from 'react';
import { RiDeleteBinLine } from "react-icons/ri";
import { useDispatch,useSelector } from 'react-redux';
import { updateCartItemQuantity, removeFromCart } from "../../redux/cartSlice";
import { fetchCart } from "../../redux/cartSlice"

const CartContent = ({ cart, user, guestId }) => {
  const dispatch = useDispatch();
  // Handle quantity update
  const handleAddToCart = (productId, delta, quantity, size, color) => {
    const newQuantity = quantity + delta;

    if (newQuantity >= 1) {
      dispatch(
        updateCartItemQuantity({
          productId,
          quantity: newQuantity,
          guestId,
          user,
          size,
          color,
        })
      );

      console.log(
        "updateCartItemQuantity",
        productId,
        delta,
        quantity,
        size,
        color,
        user,
        guestId
      );
    }
  };

  // Handle removal
  const handleRemoveFromCart = (productId, size, color) => {
    console.log("remove btn", productId, size, color);
    dispatch(
      removeFromCart({
        productId,
        guestId,
        user,
        size,
        color,
      })
    );
  };
  useEffect(() => {
    console.log("CART STATE IS:", cart);

    if (user) {
      dispatch(fetchCart({ user }));
    } else if (guestId) {
      dispatch(fetchCart({ guestId }));
    }
  }, [user, guestId]);


  return (
    <div>
      {cart.products.map((product, index) => (
        <div
          key={index}
          className="flex items-start justify-between py-5 border-b border-gray-300"
        >
          <div className="flex items-center">
            <img
              className="w-20 h-24 object-cover mr-4 rounded"
              src={product.image}
              alt={product.name}
            />

            <div>
              <h3 className="font-medium">{product.name}</h3>

              <p className="text-sm text-gray-500">
                size: {product.size} | color: {product.color}
              </p>

              <div className="flex items-center mt-2">
                <button
                  onClick={() =>
                    handleAddToCart(
                      product.productId,
                      1,
                      product.quantity,
                      product.size,
                      product.color
                    )
                  }
                  className="border rounded px-2 py-1 text-xl font-medium cursor-pointer"
                >
                  +
                </button>

                <span className="mx-3">{product.quantity}</span>

                <button
                  onClick={() =>
                    handleAddToCart(
                      product.productId,
                      -1,
                      product.quantity,
                      product.size,
                      product.color
                    )
                  }
                  className="border rounded px-2 py-1 text-xl font-medium cursor-pointer"
                >
                  -
                </button>
              </div>
            </div>
          </div>

          <div className="text-right">
            <p className="font-semibold">${product.price.toLocaleString()}</p>

            <button
              onClick={() =>
                handleRemoveFromCart(
                  product.productId,
                  product.size,
                  product.color
                )
              }
            >
              <RiDeleteBinLine className="w-6 h-6 text-red-600 cursor-pointer mt-2" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartContent;
