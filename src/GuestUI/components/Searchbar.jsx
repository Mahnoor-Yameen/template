import React from 'react'
import { Link } from 'react-router-dom'
import { FaSearch } from "react-icons/fa";

export default function Searchbar() {
  return (
    <>
    {/* <button className='btn btn-dark my-3 '><Link to="/searchinput" className='text-decoration-none text-light'>Search</Link></button> */}

<div className='ms-60 flex  items-center  bg-white border-black border-2   pe-2 rounded-md '>
    <div><input className='rounded-md w-96 border-none ps-3  py-2' placeholder='Search any Product ' type="text" /></div>
    <div className='cursor-pointer'><FaSearch size={18}/></div>
</div>



{/* jb hum search icon p click krengy tb keyword jayega and naya page khulyga with items found or not found  */}

    </>
  )
}
