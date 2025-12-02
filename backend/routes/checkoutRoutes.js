const express= require("express");
const Checkout = require("../models/Checkout");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const {protect} =require("../middleware/authmiddleware");

const router= express.Router()
// @route POST /api/checkout
// @desc Create a new checkout session
// @access Private
router.post("/", protect, async(req,res)=>{
    const {checkoutItems, shippingAddress, paymentMethod, totalPrice}=req.body;
    if(!checkoutItems || checkoutItems.length===0){
        return res.status(400).json({message: "no items in checkout"})
    }
    
    try{
        //Create a new checkout session 
        const newCheckout= await Checkout.create({
            user: req.profileUser,
            checkoutItems: checkoutItems,
            shippingAddress,
            paymentMethod,
            totalPrice,
            paymentStatus:"Pending",
            isPaid:false,
        });
        console.log(`Checkout created for user: ${req.profileUser._id}`);
        res.status(201).json(newCheckout);
    }
    catch(error){
        console.error("Error Creating checkout session",error);
        res.status(500).json({message: "Server Error"});
    }
});

// @route PUT /api/checkout/:id/pay
// @desc Update checkout to mark as paid after succesfull payment
// @access Private
router.put("/:id/pay",protect,async(req,res)=>{
    const {paymentMethod, paymentDetails, paymentStatus}= req.body;

    try{
        const checkout=await Checkout.findById(req.params.id);
        
        if(!checkout){
            return res.status(404).json({message : "Checkout not found"});
        }
        if(paymentStatus === "paid"){
            checkout.isPaid=true;
            checkout.paymentStatus=paymentStatus;
            checkout.paymentDetails=paymentDetails;
            checkout.paidAt=Date.now();
            await checkout.save();
            res.status(200).json(checkout);
        }else{
            res.status(400).json({ message: "Invalid Payment Status"});
        }
    }catch(error){
        console.error(error);
        res.status(500).json({ message: "Server Error"});
    }
});

// @route POST /api/checkout/:id/finalize
// @desc Finalize checkout and convert to an order after payment confirmation
// @access Private
router.post("/:id/finalize", protect, async (req, res) => {
  try {
    const checkout = await Checkout.findById(req.params.id);

    if (!checkout) {
      return res.status(404).json({ message: "Checkout not found" });
    }

    // ✅ Check if already finalized
    if (checkout.isFinalized) {
      return res.status(400).json({ message: "Checkout already finalized" });
    }

    // ✅ Check if paid
    if (!checkout.isPaid) {
      return res.status(400).json({ message: "Checkout is not paid" });
    }

    // ✅ Validate data before creating order
    if (!checkout.shippingAddress || !checkout.shippingAddress.country) {
      return res.status(400).json({
        message: "Shipping address is incomplete. 'country' field missing.",
      });
    }

    // ✅ Ensure each checkoutItem has a quantity (default 1 if missing)
    const orderItems = checkout.checkoutItems.map((item) => ({
      productId: item.productId,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity || 1, // Default quantity if not provided
    }));

    // ✅ Create final order
    const finalOrder = await Order.create({
      user: checkout.user,
      orderItems,
      shippingAddress: checkout.shippingAddress,
      paymentMethod: checkout.paymentMethod,
      totalPrice: checkout.totalPrice,
      isPaid: true,
      paidAt: checkout.paidAt,
      isDelivered: false,
      paymentStatus: "paid",
      paymentDetails: checkout.paymentDetails || {},
    });

    // ✅ Mark checkout as finalized
    checkout.isFinalized = true;
    checkout.finalizedAt = Date.now();
    await checkout.save();

    // ✅ Delete cart associated with user (optional)
    await Cart.findOneAndDelete({ user: checkout.user });

    res.status(201).json({
      message: "Order finalized successfully",
      order: finalOrder,
    });
  } catch (error) {
    console.error("❌ Finalize checkout error:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

module.exports = router;
