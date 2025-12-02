// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// //Fetch all orders (admin only)
// export const fetchAllOrders= createAsyncThunk(
//     "adminOrders/fetchAllOrders",
//     async(__DO_NOT_USE__ActionTypes,{ rejectWithValue })=>{
//         try{
//             const response=await axios.get(
//                 `${import.meta.env.VITE_BACKEND_URL}/api/admin/orders`,{
//                     headers:{
//                         Authorization: `Bearer ${localStorage.getItem("userToken")}`,
//                     },
//                 }
//             );
//             return response.data;
//         }catch(error){
//             return rejectWithValue(error.response.data)
//         }
//     }
// );


// //update order delivery status
// export const updateOrderStatus= createAsyncThunk(
//     "adminOrders/updateOrderStatus",
//     async({id,status},{ rejectWithValue })=>{
//         try{
//             const response=await axios.put(
//                 `${import.meta.env.VITE_BACKEND_URL}/api/admin/orders/${id}`,{status},{
//                     headers:{
//                         Authorization: `Bearer ${localStorage.getItem("userToken")}`,
//                     },
//                 }
//             );
//             return response.data;
//         }catch(error){
//             return rejectWithValue(error.response.data)
//         }
//     }
// );

// //Delete order
// export const deleteOrder= createAsyncThunk(
//     "adminOrders/deleteOrder",
//     async({id},{ rejectWithValue })=>{
//         try{
//             await axios.delete(
//                 `${import.meta.env.VITE_BACKEND_URL}/api/admin/orders/${id}`,{
//                     headers:{
//                         Authorization: `Bearer ${localStorage.getItem("userToken")}`,
//                     },
//                 }
//             );
//             return id;
//         }catch(error){
//             return rejectWithValue(error.response.data)
//         }
//     }
// );

// const adminOrderSlice = createSlice({
//   name: "adminOrder",
//   initialState: {
//     orders: [],
//     totalOrders: 0,
//     totalSales: 0,
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       // Fetch all Orders
//       .addCase(fetchAllOrders.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchAllOrders.fulfilled, (state, action) => {
//         state.loading = false; // ✅ changed from true → false (logical correction but not data flow)
//         state.orders = action.payload;
//         state.totalOrders = action.payload.length;

//         // Calculate total sales
//         const totalSales = action.payload.reduce((acc, order) => {
//           return acc + order.totalPrice;
//         }, 0);
//         state.totalSales = totalSales;
//       })
//       .addCase(fetchAllOrders.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload?.message;
//       })

//       // Update Order Status
//       .addCase(updateOrderStatus.fulfilled, (state, action) => {
//         const updatedOrder = action.payload;
//         const orderIndex = state.order.findIndex(
//           (order) => order._id === updatedOrder._id
//         );
//         if (orderIndex !== -1) {
//           state.order[orderIndex] = updatedOrder;
//         }
//       })

//       // Delete Order
//       .addCase(deleteOrder.fulfilled, (state, action) => {
//         state.order = state.order.filter(
//           (order) => order._id !== action.payload
//         );
//       });
//   },
// });

// export default adminOrderSlice.reducer;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

//Fetch all orders (admin only)
export const fetchAllOrders = createAsyncThunk(
  "adminOrders/fetchAllOrders",
  async (__DO_NOT_USE__ActionTypes, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/orders`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

//update order delivery status
export const updateOrderStatus = createAsyncThunk(
  "adminOrders/updateOrderStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/orders/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

//Delete order
export const deleteOrder = createAsyncThunk(
  "adminOrders/deleteOrder",
  async ({ id }, { rejectWithValue }) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/admin/orders/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: error.message });
    }
  }
);

const adminOrderSlice = createSlice({
  name: "adminOrder",
  initialState: {
    orders: [],      // plural — component expects "orders"
    totalOrders: 0,
    totalSales: 0,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all Orders
      .addCase(fetchAllOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false;

        // ensure payload shape is handled whether it's undefined or not an array
        const payload = action.payload || [];
        const ordersArray = Array.isArray(payload) ? payload : payload.orders || [];

        state.orders = ordersArray;
        state.totalOrders = Array.isArray(ordersArray) ? ordersArray.length : 0;

        // Calculate total sales safely
        const totalSales = Array.isArray(ordersArray)
          ? ordersArray.reduce((acc, order) => acc + (order.totalPrice || 0), 0)
          : 0;
        state.totalSales = totalSales;
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || action.error?.message || "Failed to fetch orders";
      })

      // Update Order Status
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const updatedOrder = action.payload;
        const orderIndex = state.orders.findIndex(
          (order) => order._id === updatedOrder._id
        );
        if (orderIndex !== -1) {
          state.orders[orderIndex] = updatedOrder;
        }
      })

      // Delete Order
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.orders = state.orders.filter((order) => order._id !== action.payload);
      });
  },
});

export default adminOrderSlice.reducer;
