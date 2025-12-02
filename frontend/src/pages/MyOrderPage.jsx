import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {useDispatch,useSelector} from "react-redux"
import {fetchUserOrders} from "../redux/orderSlice"
const MyOrderPage = () => {
  const dispatch=useDispatch();
  const navigate = useNavigate();
  const {orders,loading,error} =useSelector((state)=> state.orders)

  useEffect(() => {
    dispatch(fetchUserOrders());
  }, [dispatch]);

  const handleRowClick = (orderId) => {
    navigate(`/order/${orderId}`);
  };
  if(loading) return <p>Loading...</p>
  if(error) return <p>Error: {error}</p>

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-white rounded-lg shadow-md">
      <h2 className="text-xl sm:text-2xl font-bold mb-4">My Orders</h2>

      {orders.length === 0 ? (
        <p className="text-gray-600">Loading orders...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg">
            <thead className="bg-gray-100 text-gray-700 text-sm sm:text-base">
              <tr>
                <th className="p-3 text-left">Image</th>
                <th className="p-3 text-left">Order ID</th>
                <th className="p-3 text-left">Created</th>
                <th className="p-3 text-left">Shipping Address</th>
                <th className="p-3 text-left">Items</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm sm:text-base">
              {orders.map((order) => (
                <tr
                  key={order._id}
                  onClick={() => handleRowClick(order._id)}
                  className="cursor-pointer bg-white hover:bg-gray-50 transition"
                >
                  <td className="p-3">
                    <img
                      src={order.orderItems[0].image}
                      alt={order.orderItems[0].name}
                      className="w-14 h-14 object-cover rounded-md shadow-sm"
                    />
                  </td>
                  <td className="p-3 font-semibold">#{order._id}</td>
                  <td className="p-3 whitespace-nowrap">
                    {order.createdAt.toLocaleString()}
                  </td>
                  <td className="p-3">
                    {order.shippingAddress.city},{" "}
                    {order.shippingAddress.country}
                  </td>
                  <td className="p-3 text-center">
                    {order.orderItems.length}
                  </td>
                  <td className="p-3">${order.totalPrice}</td>
                  <td className="p-3">
                    {order.isPaid ? (
                      <span className="text-green-700 font-medium bg-green-200 px-2 py-1 rounded-md text-xs sm:text-sm">
                        Paid
                      </span>
                    ) : (
                      <span className="text-red-700 font-medium bg-red-200 px-2 py-1 rounded-md text-xs sm:text-sm">
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyOrderPage;
