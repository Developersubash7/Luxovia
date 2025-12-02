import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import UserLayout from './components/Layout/UserLayout'
import Home from './pages/Home'
import {Toaster} from "sonner"
import Login from './pages/Login'
import RegisterPage from './pages/Register'
import Profile from './pages/Profile'
import CollectionPages from './pages/CollectionPages'
import ProductDetails from './components/Products/ProductDetails'
import Checkout from './components/Cart/Checkout'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import OrderDetailsPage from './components/Products/OrderDetailsPage'
import MyOrderPage from './pages/MyOrderPage'
import AdminLayout from './components/Admin/AdminLayout'
import AdminHomePage from './pages/AdminHomePage'
import UserManagement from './components/Admin/UserManagement'
import ProductManagement from './components/Admin/ProductManagement'
import EditProductPage from './components/Admin/EditProductPage'
import OrderManagement from './components/Admin/OrderManagement'

import { Provider } from 'react-redux';
import store from './redux/store'
import ProtectedRoute from './components/Common/ProtectedRoute'

function App() {

  return (
    <Provider store={store}>
    <BrowserRouter>
    <Toaster position ="top-right"/>
    <Routes>
      {/* User Layout */}
      <Route path='/' element={<UserLayout/>}>
        <Route index element={<Home/>}></Route>
        <Route path='login' element={<Login/>} ></Route>
        <Route path='register' element={<RegisterPage/>}></Route>
        <Route path='profile' element={<Profile/>}></Route>
        <Route path='collections/:collection' element={<CollectionPages/>}></Route>
        <Route path='product/:id' element={<ProductDetails/>}/>
        <Route path='/checkout' element={<Checkout/>}/>
        <Route path='/order-confirmation' element={<OrderConfirmationPage/>} />
        <Route path='/order/:id' element={<OrderDetailsPage/>}/>
        <Route path='my-orders' element={<MyOrderPage/>}/>
      </Route>
      <Route path='/admin' element={
        <ProtectedRoute role="admin">
          <AdminLayout/>
        </ProtectedRoute>
        
        }>
        <Route index element={<AdminHomePage/>}/>
        <Route path='users' element={<UserManagement/>}/>
        <Route path='products' element={<ProductManagement/>} />
        <Route path='products/:id/edit' element={<EditProductPage/>}/>
        <Route path='orders' element={<OrderManagement/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    </Provider>
  )
}

export default App
