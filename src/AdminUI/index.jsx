import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'

// ADMINS COMPONENTS/PAGES
import NavigAdmin from './components/NavigAdmin'
import ContactUs from './pages/ContactUs'
import DorderOne from './pages/DorderOne'
import DQueryOne from './pages/DQueryOne'
import Orders from './pages/Orders'
import Users from './pages/Users'


// OTHER COMPONENTS/PAGES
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
import ProductCategory from './pages/ProductCategory'



export default function AdminUI() {

  return (
    <>
    
    
<NavigAdmin/>
    
          <Routes>
{/* ADMIN COMPONENTS */}
<Route path="/productcategory" element={<ProductCategory />} />



            {/* OTHER COMPONENTS */}
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Home />} />
            <Route path="/login" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/hairextension" element={<HairExtension />} />
            <Route path="/hairessential" element={<HairEssential />} />
            <Route path="/hairunit" element={<HairUnit />} />
            <Route path="/products/:hollowtwo" element={<DProductOne />} />
            <Route path="/order/:hollowthree" element={<DorderOne />} />
            <Route path="/query/:hollowfour" element={<DQueryOne />} />


            <Route path="/service" element={<ServicePage />} />
            <Route path="/queries" element={<ContactUs />} />

            <Route path="/blog" element={<Blog />} />
            <Route path="/refund" element={<Refund />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/users" element={<Users />} />

            <Route path="/payment" element={<Payment />} />
            <Route path="/hairdresser" element={<HairDresser />} />

            <Route path="/searchinput" element={<SearchInput />} />

            <Route path="/section" element={<Section />} />
            <Route path="/terms" element={<TermsService />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/contactus" element={<Contactus />} />

            <Route path="*" element={<Page404 />} />

            {/* koi aisa link ho jo /product/yahan jo bhi ho-- araha ho to dproductone pe kholna usko */}

          </Routes>





      <Footer/>








    </>
  )
}
