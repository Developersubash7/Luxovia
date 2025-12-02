import React, { useEffect, useState } from 'react'
import Hero from '../components/Layout/Hero'
import GenderCollection from '../components/Products/GenderCollection'
import Newarrivals from '../components/Products/Newarrivals'
import ProductDetails from '../components/Products/ProductDetails'
import ProductGrid2 from '../components/Products/ProductGrid2'
import FeaturedCollection from '../components/Products/FeaturedCollection'
import FeaturedSession from '../components/Products/FeaturedSession'
import {useDispatch, useSelector} from "react-redux"
import { fetchProductsByFilters } from '../redux/productSlice'
import axios from 'axios'


const Home = () => {
  const dispatch= useDispatch();
  const {products,loading, error} = useSelector((state)=>state.product)
  const [bestSellerProduct, setbestSellerProduct]= useState(null)
  useEffect(()=>{
    //Fetch products for a specific collection
    dispatch(fetchProductsByFilters({
      gender:"Women",
      category:"Bottom Wear",
      limit:8
    }))
    //Fetch best seller product
    const fetchBestSeller=async()=>{
      try{
        const response= await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`
        )
        setbestSellerProduct(response.data)
      }catch(error){
        console.log(error)
      }
    }
    fetchBestSeller()
  },[dispatch])
  return (
    <div>
      <Hero/>
      <GenderCollection/>
      <Newarrivals/>
      {/* Best Seller */}
      <h2 className='text-3xl text-center font-bold mt-10 md:mb-4'>Best Seller</h2>
      {bestSellerProduct ? (<ProductDetails productId={bestSellerProduct._id} />):( <p className='text-center'>Loading best seller products</p>)}
      
      <div className='container mx-auto'>
        <h2 className='text-3xl text-center font-bold mb-4'>Top Wears for Women</h2>
        
        <ProductGrid2 products={products} loading={loading} error={error}/>
      </div>
      <FeaturedCollection/>
      <FeaturedSession/>
    </div>
  )
}

export default Home
