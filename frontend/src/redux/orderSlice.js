import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

//createAsyncThunk("actionType", async (arg, thunkAPI) => { ... })

//Async Thunk to fetch user orders
export const fetchUserOrders = createAsyncThunk(
  "orders/fetchUserOrders", // ✅ Correct position (string, not in object)
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/orders/my-orders`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      return response.data; // ✅ Send the data to reducer
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Failed to fetch orders" });
    }
  }
);

//Async Thunk to fetch Order details by ID
export const fetchOrdersDetails = createAsyncThunk(
  "orders/fetchOrdersDetails",
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/orders/${orderId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      return response.data; // ✅ Send the data to reducer
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Failed to fetch orders" });
    }
  }
);

const orderSlice = createSlice({
    name:"order",
    initialState:{
        orders:[],
        totalOrders:0,
        orderDetails: null,
        loading:false,
        error: null,
    },
    reducers:{

    },
    extraReducers:(builder)=>{
        builder
        //Fetch user orders
        .addCase(fetchUserOrders.pending, (state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(fetchUserOrders.fulfilled, (state ,action)=>{
            state.loading=false;
            state.orders=action.payload;
        })
        .addCase(fetchUserOrders.rejected, (state ,action)=>{
            state.loading=false;
            state.error=action.payload.message;
        })
        //Fetch orders details by id
        .addCase(fetchOrdersDetails.pending, (state)=>{
            state.loading=true;
            state.error=null;
        })
        .addCase(fetchOrdersDetails.fulfilled, (state ,action)=>{
            state.loading=false;
            state.orderDetails=action.payload;
        })
        .addCase(fetchOrdersDetails.rejected, (state ,action)=>{
            state.loading=false;
            state.error=action.payload.message;
        })
    }
})
export default orderSlice.reducer
