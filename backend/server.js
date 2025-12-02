// const express=require("express");
// const cors= require("cors");
// const dotenv= require("dotenv");
// dotenv.config();
// const connectDB=require('./config/db')
// const userRoutes=require("./routes/userRoutes")
// const productRoutes = require("./routes/Product");
// const cartRoutes=require("./routes/cartRoutes");
// const checkoutRoutes=require("./routes/checkoutRoutes");
// const orderRoutes= require("./routes/orderRoutes");
// const uploadRoutes= require("./routes/uploadRoutes");
// const subscriberRoute=require("./routes/subscriberRoute");
// const adminRoutes=require("./routes/adminRoute");
// const productAdminRoutes=require("./routes/productAdminRoutes");
// const orderAdminRoutes=require("./routes/orderAdminRoutes");


// const app=express();
// app.use(express.json());
// app.use(cors());
// app.use(express.json({ limit: "10mb", type: "*/*" }));
// app.use("/api/users", userRoutes)
// app.use("/api/products",productRoutes)
// app.use("/api/cart",cartRoutes)
// app.use("/api/checkout",checkoutRoutes)
// app.use("/api/orders", orderRoutes)
// app.use("/api/upload", uploadRoutes)
// app.use("/api", subscriberRoute)
// app.use("/api/admin/users",adminRoutes)
// app.use("/api/admin/products",productAdminRoutes)
// app.use("/api/admin/orders",orderAdminRoutes)


// connectDB();


// const PORT=process.env.PORT || 3000 ;
// // It Reads the `.env` file and loads all variables into the special `process.env` object in Node.js.
// // Connect to MongoDB;



// app.get("/",(req,res)=>{
//     res.send("Welcome To Luxovia API! ")
// })

// app.listen(PORT,()=>{
//     console.log(`Server is running on http://localhost:${PORT}`);
// })




// server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");

// route imports
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/Product");
const cartRoutes = require("./routes/cartRoutes");
const checkoutRoutes = require("./routes/checkoutRoutes");
const orderRoutes = require("./routes/orderRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const subscriberRoute = require("./routes/subscriberRoute");
const adminRoutes = require("./routes/adminRoute");
const productAdminRoutes = require("./routes/productAdminRoutes");
const orderAdminRoutes = require("./routes/orderAdminRoutes");

const app = express();

// parse JSON only when Content-Type is application/json
app.use(express.json());
// parse urlencoded bodies (for html form submits if needed)
app.use(express.urlencoded({ extended: true }));

app.use(cors());

// ---- routes ----
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api", subscriberRoute);
app.use("/api/admin/users", adminRoutes);
app.use("/api/admin/products", productAdminRoutes);
app.use("/api/admin/orders", orderAdminRoutes);

connectDB();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Welcome To Luxovia API!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
