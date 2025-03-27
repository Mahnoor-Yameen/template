import React from 'react'
import Home from './../../GuestUI/pages/Home'
import NavGuest from './../../GuestUI/components/NavGuest'
import Footer from '../../GuestUI/components/Footer'

export default function Website() {
  return (
    <>
    <div className='pt-3 w-100'>
      
      <NavGuest/>
      <Home/>
      <Footer/>

</div>
    
    
    </>
  )
}

