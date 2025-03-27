import React, {useState, useContext} from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import { useLocation } from 'react-router-dom';
import { AccountContextVariable } from '../GlobalContext/AccountContext'



// ADMINS COMPONENTS/PAGES
import ContactUs from './pages/ContactUs'
import DorderOne from './pages/DorderOne'
import DQueryOne from './pages/DQueryOne'
import Users from './pages/Users'
import Zone from './pages/Zone'
import Sidebar from './components/Sidebar'
import AllProducts from './pages/AllProducts';
import AllServices from './pages/AllServices';

// Other WEBSITE COMPONENTS COMPONENTS/PAGES
import Products from './../GuestUI/pages/Products'
import Page404 from './../GuestUI/pages/Page404'
import Footer from './../GuestUI/components/Footer'
// import DSpecificCategoryProducts from './../GuestUI/pages/DSpecificCategoryProducts'
import DProductOne from './../GuestUI/pages/DProductOne'
import Profile from './../GuestUI/pages/Profile'
import Payment from './../GuestUI/pages/Payment'
import HairExtension from './../GuestUI/pages/HairExtension'
import HairEssential from './../GuestUI/pages/HairEssential'
import HairUnit from './../GuestUI/pages/HairUnit'
import Section from './../GuestUI/components/Section'
import ServicePage from './../GuestUI/pages/ServicePage'
import Blog from './../GuestUI/pages/Blog'
import Refund from './../GuestUI/pages/Refund'
import Privacy from './../GuestUI/pages/Privacy'
import TermsService from './../GuestUI/pages/TermsService'
import Shipping from './../GuestUI/pages/Shipping'
import Contactus from './../GuestUI/pages/Contactus'
import Checkout from './../GuestUI/pages/Checkout'
import HairDresser from './../GuestUI/pages/HairDresser'
import SearchInput from "./../GuestUI/pages/SearchInput"
import Website from './pages/Website';
import AllCategories from './pages/AllCategories';
import SingleProductDynamic from './pages/SingleProductDynamic';


export default function AdminUI() {

  const [BigOpenn,setBigOpenn] = useState(true)
  const {account_dispatch} = useContext(AccountContextVariable)
  const location = useLocation();
 
 

  return (
    <>
    
{/* MAIN FLEX JISMAIN SIDEBAR AND LEFT SIDE WALI UI H */}
<div className="flex"> 

     {/* A */}
    <Sidebar  BigOpen={BigOpenn}/>


     {/* B */}
<div className={`${BigOpenn ? 'ms-72 ps-4 w-100 pt-7 parcha_rang rounded-s-3xl' : ' rounded-s-3xl ms-24 ps-2 w-100 pt-5 parcha_rang '}`}>

{/* NAVIGATION BAR */}
<div className='flex items-center'>

  {/* Toggle */}
<div className='cursor-pointer TOGGLE_HOVER_LINE' onClick={()=>{setBigOpenn(!BigOpenn)}}>
<div className='w-5 h-1 tez_rang mx-1 my-1 rounded '></div>
<div className='w-7 h-1 tez_rang mx-1  rounded'></div>
<div className='w-6 h-1 tez_rang mx-1 my-1 rounded'></div>
</div>

{/* HEADING agr / login register ata hai to heading dashboard ayegi */} 
<div className='ms-4 font-mono font-bold text-3xl capitalize'>
{location.pathname === '/' || location.pathname === '/login' || location.pathname === '/register'   ? 'dashboard' : location.pathname.split('/').filter(Boolean).join(' / ')}
</div>


{/* Other links */}
<button className='ms-auto me-6 p-2 rounded-md mb-1 tez_rang text-white' onClick={()=>{account_dispatch({type:'LOGOUT'}); cart_dispatch({type:'CLEAR_CART'})}}>Logout</button>
</div>



{/* THEN PAGE DATAS */}
          <Routes>
            {/* HOME PAGE ACCESS */}
            <Route path="/" element={<Zone />} />
            <Route path="/dashboard" element={<Zone />} />
            <Route path="/register" element={<Zone />} />
            <Route path="/login" element={<Zone />} />


            {/* SIDEBAR PAGES */}
            <Route path="/queries" element={<ContactUs />} />   
            <Route path="/order/:hollowthree" element={<DorderOne />} />
            <Route path="/query/:hollowfour" element={<DQueryOne />} />
            <Route path="/users" element={<Users />} />
            <Route path="/website" element={<Website/>} />       
            <Route path="/all_products" element={<AllProducts/>} />    
            <Route path="/all_services" element={<AllServices/>} />    
            <Route path="/all_categories" element={<AllCategories/>} />       


            {/* Dynamic Pages */}
            <Route path="/all_products/:product_by_id" element={<SingleProductDynamic />} />
        


            {/* <Route path="/pos" element={<POS/>} />      our  */}
            {/* <Route path="/customers" element={<Customers/>} />      our  */}
            {/* <Route path="/posinvoiceprint" element={<POSInvoicePrint/>} />      our  */}

{/* ROUTING FOR BASIC WEBSITE  */}
        <Route path="/products" element={<Products />} />
        <Route path="/hairextension" element={<HairExtension />} />
        <Route path="/hairessential" element={<HairEssential />} />
        <Route path="/hairunit" element={<HairUnit />} />
        <Route path="/products/:hollowtwo" element={<DProductOne />} />
        <Route path="/service" element={<ServicePage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/refund" element={<Refund />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/hairdresser" element={<HairDresser />} />
        <Route path="/searchinput" element={<SearchInput />} />
        <Route path="/section" element={<Section />} />
        <Route path="/terms" element={<TermsService />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/contactus" element={<Contactus />} />
          </Routes>
</div>
</div>



    </>
  )
}
