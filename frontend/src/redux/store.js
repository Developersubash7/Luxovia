import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice";
import authReducer from "./authSlice";
import cartReducer from "./cartSlice";
import checkoutReducer from "./checkoutSlice"
import orderReducer from"./orderSlice"
import adminReducer from "./adminSlice"
import adminProductReducer from "./adminProductSlice";
import adminOrdersReducer from "./adminOrderSlice"
const store = configureStore({
  reducer: {
    auth: authReducer, 
    product: productReducer,
    cart: cartReducer,
    checkout: checkoutReducer,
    orders:orderReducer,
    admin: adminReducer,
    adminProducts:adminProductReducer,
    adminOrders:adminOrdersReducer
  },
});

export default store;
