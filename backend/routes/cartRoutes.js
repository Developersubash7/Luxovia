const express = require("express");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { protect } = require("../middleware/authmiddleware");

const router = express.Router();

//Helper function to get a cart by user Id or guest Id
const getCart = async (user, guestId) => {
    if (user) return await Cart.findOne({ user: user });
    if (guestId) return await Cart.findOne({ guestId: guestId });
    return null;
};


// @route POST /api/cart
// @desc Add a product to the cart for a guest or logged in user
// @access Public
router.post("/", async (req, res) => {
    const { productId, quantity, size, color, guestId, user } = req.body;
    console.log(productId, quantity, size, color, guestId, user, "reached route add")
    try {
        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: "Product not found" });

        // Determine if the user is logged in or guest
        let cart = await getCart(user, guestId);

        //If the cart exists, Update it
        if (cart) {
            const productIndex = cart.products.findIndex(
                (p) =>
                    p.productId.toString() === productId &&
                    p.size == size &&
                    p.color === color
            );
            if (productIndex > -1) {
                //If the product aleady exist, update the quantity
                cart.products[productIndex].quantity += quantity;
            }
            else {
                //add new product
                cart.products.push({
                    productId,
                    name: product.name,
                    image: product.images[0].url,
                    price: product.price,
                    size,
                    color,
                    quantity,
                });
            }
            //Recalculate the total price
            cart.totalPrice = cart.products.reduce(
                (acc, item) => acc + item.price * item.quantity, 0
            );
            await cart.save();
            return res.status(200).json(cart);

        }
        else {
            //Create a new cart for the guest or user
            const newCart = await Cart.create({
                user: user ? user : undefined,
                guestId: guestId ? guestId : "guest_" + new Date().getTime(),
                products: [
                    {
                        productId,
                        name: product.name,
                        image: product.images[0].url,
                        price: product.price,
                        size,
                        color,
                        quantity,
                    },
                ],
                totalPrice: product.price * quantity
            });
            return res.status(201).json(newCart);
        }
    } catch (error) {
        console.error("ADD TO CART ERROR >>>", error);
        return res.status(500).json({ message: "Server Error add", error: error.message });
    }
});


// @route PUT /api/cart
// @desc Update product quantity in the cart for a guest or logged-in user
// @access Public
router.put("/", async (req, res) => {
    const { productId, quantity, size, color, guestId, user } = req.body;
    try {
        // Determine if the user is logged in or guest
        let cart = await getCart(user, guestId);
        if (!cart) return res.status(404).json({ message: "Cart nott found" });

        const productIndex = cart.products.findIndex(
            (p) =>
                p.productId.toString() === productId &&
                p.size == size &&
                p.color === color
        );
        if (productIndex > -1) {
            //update the quantity
            if (quantity > 0) {
                cart.products[productIndex].quantity = quantity;
            }
            else {
                cart.products.splice(productIndex, 1) // Remove product if quantity is 0
            }
            cart.totalPrice = cart.products.reduce(
                (acc, item) => acc + item.price * item.quantity, 0
            );
            await cart.save();
            return res.status(200).json(cart);
        }
        else {
            return res.status(404).json({ message: "Product not found in cart" });
        }
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Server Error update" })
    }
})

// @route DELETE /api/cart
// @desc Remove a product from the cart for a guest or logged-in user
// @access Public
router.delete("/", async (req, res) => {
    const { productId, size, color, guestId, user } = req.body;

    try {
        // 1️⃣ Find the cart (user or guest)
        let cart = await getCart(user, guestId);
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        // 2️⃣ Locate product inside cart
        const productIndex = cart.products.findIndex(
            (p) =>
                p.productId.toString() === productId &&
                p.size === size &&
                p.color === color
        );

        if (productIndex === -1) {
            return res
                .status(404)
                .json({ message: "Product not found in cart" });
        }

        // 3️⃣ Remove the product using splice
        cart.products.splice(productIndex, 1);

        // 4️⃣ Recalculate total price
        cart.totalPrice = cart.products.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        );

        // 5️⃣ Save updated cart
        await cart.save();

        return res.status(200).json(cart);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server Error del" });
    }
});


// @route GET /api/cart
// @desc Get cart for a guest or logged-in user
// @access Public
router.get("/", async (req, res) => {
    const { user, guestId } = req.query;   // GET uses query params

    try {
        // 1️⃣ Find the cart (either user or guest)
        let cart = await getCart(user, guestId);

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        // 2️⃣ Recalculate total price (optional safety step)
        cart.totalPrice = cart.products.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        );

        // 3️⃣ Return the cart
        return res.status(200).json(cart);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server Error get" });
    }
});

// @route POST /api/cart/merge
// @desc Merge guest cart into user cart on login
// @access Private
// router.post("/merge", protect, async (req, res) => {
//     const { guestId } = req.body;
//     const userId = req.user && req.user._id;
//     if (!userId) return res.status(401).json({ message: "Unauthorized" });

//     try {
//         // Find the guest cart and user cart
//         const userCart = await Cart.findOne({ user: userId });
//         const guestCart = await Cart.findOne({ guestId });

//         if (guestCart) {
//             if (guestCart.products.length === 0) {
//                 return res.status(400).json({ message: "Guest cart is an empty" })
//             }
//             if (userCart) {
//                 //Merge guest cart into user cart
//                 guestCart.products.forEach((guestItem) => {
//                     const productIndex = userCart.products.findIndex((item) =>
//                         item.productId.toString() === guestItem.productId.toString() && item.size === guestItem.size && item.color === guestItem.color)

//                     if (productIndex > -1) {
//                         //If the items exist in the user cart, update the quantity
//                         userCart.products[productIndex].quantity += guestItem.quantity;
//                     } else {
//                         //Otherwise, add the guest items to the cart
//                         userCart.products.push(guestItem);
//                     }
//                 });
//                 // 2️⃣ Recalculate total price (optional safety step)
//                 userCart.totalPrice = userCart.products.reduce(
//                     (acc, item) => acc + item.price * item.quantity,
//                     0
//                 );
//                 await userCart.save();

//                 //Remove the guest cart after merging
//                 try {
//                     await Cart.findOneAndDelete({ guestId });
//                 } catch (error) {
//                     console.error("Error Deleting guest", error)
//                 }
//                 return res.status(200).json(userCart);
//             }
//         }
//         else {
//             //If the user has no exisitng cart, assign the guest to the user
//             guestCart.user = req.user._id;
//             guestCart.guestId = undefined;
//             await guestCart.save();
//             res.status(200).json(guestCart)
//         }
//     }
//     catch (error) {
//         console.error(error)
//         res.status(500).json({ message: "Server Error merge" });
//     }
// });

// @route POST /api/cart/merge
// @desc Merge guest cart into user cart on login
// @access Private
// router.post("/merge", protect, async (req, res) => {
//   const { guestId, user } = req.body;
//   const userId = user && user._id;
//   if (!userId) return res.status(401).json({ message: "Unauthorized" });

//   try {
//     // Use userId (not undeclared `user`)
//     const userCart = await Cart.findOne({ user: userId });
//     const guestCart = await Cart.findOne({ guestId });

//     if (!guestCart) {
//       // No guest cart to merge
//       return res.status(404).json({ message: "Guest cart not found" });
//     }

//     if (guestCart.products.length === 0) {
//       return res.status(400).json({ message: "Guest cart is empty" });
//     }

//     if (userCart) {
//       // Merge guest cart into user cart
//       guestCart.products.forEach((guestItem) => {
//         const productIndex = userCart.products.findIndex(
//           (item) =>
//             item.productId.toString() === guestItem.productId.toString() &&
//             item.size === guestItem.size &&
//             item.color === guestItem.color
//         );

//         if (productIndex > -1) {
//           // If the items exist in the user cart, update the quantity
//           userCart.products[productIndex].quantity += guestItem.quantity;
//         } else {
//           // Otherwise, add the guest items to the cart
//           userCart.products.push(guestItem);
//         }
//       });

//       // Recalculate total price
//       userCart.totalPrice = userCart.products.reduce(
//         (acc, item) => acc + item.price * item.quantity,
//         0
//       );
//       await userCart.save();

//       // Remove the guest cart after merging
//       try {
//         await Cart.findOneAndDelete({ guestId });
//       } catch (error) {
//         console.error("Error deleting guest cart:", error);
//       }

//       return res.status(200).json(userCart);
//     } else {
//       // If the user has no existing cart, assign the guest cart to the user
//       guestCart.user = userId;
//       guestCart.guestId = undefined;
//       guestCart.totalPrice = guestCart.products.reduce(
//         (acc, item) => acc + item.price * item.quantity,
//         0
//       );
//       await guestCart.save();
//       return res.status(200).json(guestCart);
//     }
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ message: "Server Error merge" });
//   }
// });

// router.post("/merge", protect, async (req, res) => {
//   const { guestId, user } = req.body;
//   const userId = user && user._id;
//   if (!userId) return res.status(401).json({ message: "Unauthorized" });

//   try {
//     const userCart = await Cart.findOne({ user: userId });
//     const guestCart = await Cart.findOne({ guestId });

//     if (!guestCart) {
//       return res.status(404).json({ message: "Guest cart not found" });
//     }

//     if (!Array.isArray(guestCart.products) || guestCart.products.length === 0) {
//       return res.status(400).json({ message: "Guest cart is empty" });
//     }

//     // helper to compute total safely (ensures numbers)
//     const computeTotal = (products) =>
//       products.reduce((acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);

//     if (userCart) {
//       // Merge guest cart into user cart
//       guestCart.products.forEach((guestItem) => {
//         // create a plain clone of guestItem and remove _id so mongoose treats it as a new subdoc
//         const cloned = guestItem.toObject ? guestItem.toObject() : JSON.parse(JSON.stringify(guestItem));
//         if (cloned._id) delete cloned._id;

//         const productIndex = userCart.products.findIndex(
//           (item) =>
//             item.productId.toString() === cloned.productId.toString() &&
//             item.size === cloned.size &&
//             item.color === cloned.color
//         );

//         if (productIndex > -1) {
//           // If the items exist in the user cart, update the quantity
//           userCart.products[productIndex].quantity = Number(userCart.products[productIndex].quantity || 0) + Number(cloned.quantity || 0);
//         } else {
//           // push the cloned object (no _id) to ensure no cross-reference duplication
//           userCart.products.push(cloned);
//         }
//       });

//       // Recalculate total price
//       userCart.totalPrice = computeTotal(userCart.products);
//       await userCart.save();

//       // Remove the guest cart after merging
//       try {
//         await Cart.findOneAndDelete({ guestId });
//       } catch (error) {
//         console.error("Error deleting guest cart:", error);
//       }

//       // Debug logging (remove in production)
//       console.log("Merge complete: userCart.products.length =", userCart.products.length);

//       return res.status(200).json(userCart);
//     } else {
//       // If the user has no existing cart, assign the guest cart to the user
//       guestCart.user = userId;
//       guestCart.guestId = undefined;
//       guestCart.totalPrice = computeTotal(guestCart.products);
//       await guestCart.save();

//       console.log("Assigned guest cart to user:", guestCart._id);

//       return res.status(200).json(guestCart);
//     }
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ message: "Server Error merge" });
//   }
// });

// Merge guest cart into user cart
router.post("/merge", protect, async (req, res) => {
  const { guestId, user } = req.body;
  const userId = user && user._id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  try {
    const userCart = await Cart.findOne({ user: userId });
    const guestCart = await Cart.findOne({ guestId });
    

    if (!guestCart) {
      return res.status(404).json({ message: "Guest cart not found" });
    }

    // 🚫 Prevent double-merge (frontend may fire /merge twice)
    if (!Array.isArray(guestCart.products) || guestCart.products.length === 0) {
      return res.status(200).json({ message: "Cart already merged" });
    }

    // helper to compute total safely (ensures numbers)
    const computeTotal = (products) =>
      products.reduce(
        (acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 0),
        0
      );

    if (userCart) {
      // Merge guest cart into user cart
      guestCart.products.forEach((guestItem) => {
        // create a plain clone of guestItem and remove _id so mongoose treats it as a new subdoc
        const cloned = guestItem.toObject ? guestItem.toObject() : JSON.parse(JSON.stringify(guestItem));
        if (cloned._id) delete cloned._id;

        const productIndex = userCart.products.findIndex(
          (item) =>
            item.productId.toString() === cloned.productId.toString() &&
            item.size === cloned.size &&
            item.color === cloned.color
        );

        if (productIndex > -1) {
          // If the items exist in the user cart, update the quantity
          userCart.products[productIndex].quantity =
            Number(userCart.products[productIndex].quantity || 0) + Number(cloned.quantity || 0);
        } else {
          // push the cloned object (no _id) to ensure no cross-reference duplication
          userCart.products.push(cloned);
        }
      });

      // Recalculate total price
      userCart.totalPrice = computeTotal(userCart.products);
      await userCart.save();

      // Remove the guest cart after merging
      try {
        await Cart.findOneAndDelete({ guestId });
      } catch (error) {
        console.error("Error deleting guest cart:", error);
      }

      // Debug logging (remove in production)
      console.log("Merge complete: userCart.products.length =", userCart.products.length);

      return res.status(200).json(userCart);
    } else {
      // If the user has no existing cart, assign the guest cart to the user
      guestCart.user = userId;
      guestCart.guestId = undefined;
      guestCart.totalPrice = computeTotal(guestCart.products);
      await guestCart.save();

      console.log("Assigned guest cart to user:", guestCart._id);

      return res.status(200).json(guestCart);
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error merge" });
  }
});




module.exports = router;
