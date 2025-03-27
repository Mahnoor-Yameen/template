import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import img1 from './../../Images/Admin/Logo.jpg'
import { RiHome6Line } from "react-icons/ri";  //dashboard
import { PiHandbagLight } from "react-icons/pi";   //pos
import { IoCalendarOutline } from "react-icons/io5"; //orders
import { BsPersonPlus } from "react-icons/bs";  //customer
import { RiCouponLine } from "react-icons/ri";
import { PiPencilSimpleLineDuotone } from "react-icons/pi";
import { PiFolderPlusDuotone } from "react-icons/pi";  //services
import { MdPeopleOutline } from "react-icons/md";
import { IoReceiptOutline } from "react-icons/io5";
import { LuSettings2 } from "react-icons/lu";
import { IoPersonOutline } from "react-icons/io5";  //profile

export default function Sidebar({BigOpen}) {
  const location = useLocation();

  // Navigation items
  const navItems = [
    {
      name: 'Dashboard',
      url: "/dashboard",
      icon: <RiHome6Line size={26} />,
    },
    {
      name: 'Website',
      url: "/website",   //website pe bhjena normal wali
      icon: <RiCouponLine size={26} />,

    },
    {
      name: 'POS',
      url: "/pos",
      icon: <PiHandbagLight size={26} />,

    },{
      name: 'All Products',
      url: "/all_products",
      icon: <PiHandbagLight size={26} />,

    }
    ,{
      name: 'All Services',
      url: "/all_services",
      icon: <PiHandbagLight size={26} />,

    },
    {
      name: 'Product/Service Category',
      url: "/all_categories",
      icon: <PiHandbagLight size={26} />,

    },
    {
      name: ' Orders',
      url: "/orders",
      icon: <IoCalendarOutline size={26} />,

    },
    {
      name: 'Customers',
      url: "/customers",
      icon: <BsPersonPlus size={26} />,

    },
    
    // {
    //   name: 'Expence',
    //   url: "/expence",
    //   icon: <PiPencilSimpleLineDuotone size={26} />,

    // },
    // {
    //   name: 'Services',
    //   url: "/services",
    //   icon: <PiFolderPlusDuotone size={26} />,

    // },
    // {
    //   name: 'Branch/Store',
    //   url: "/branch",
    //   icon: <MdPeopleOutline size={26} />,

    // },
    // {
    //   name: 'Reports',
    //   url: "/reports",
    //   icon: <IoReceiptOutline size={26} />,

    // },
    // {
    //   name: 'Tools',
    //   url: "/tools",
    //   icon: <LuSettings2 size={26} />,
    // },
    {
      name: 'Profile',
      url: "/profile",
      icon: <IoPersonOutline size={26} />,
    },

  ];

  return (
    <>
    
{/* HALF OFFCANVAS */}
      <Offcanvas show={!BigOpen} className="rounded-e-3xl border-none" onHide={BigOpen} backdrop={false} scroll={true}  style={{ '--bs-offcanvas-width': '5.5rem' }}>

      <div>
      <Link to='/' className='flex items-center no-underline'>
              <img src={img1} alt="" className='w-20' />
            </Link>
          <div className=' cursor-pointer mt-3'>
            <div className=" flex-column">
              {navItems.map((val, index) => //curly bracket + backtick = expression
                <div className={`Admin-halfOC-hover hover:bg-blue-500 rounded-2xl ps-4 py-2 mt-1 ms-2 ${location.pathname == val.url ? 'Admin-halfOC-icons-white pe-1 parcha_rang rounded-2xl bg-blue-500 me-1' : null}`} key={index}>
                  <Link to={val.url} className='py-1 no-underline text-black d-flex align-items-center ' >
                    <span className='pe-3 '>{val.icon}</span>
                  </Link>
                </div>)}
            </div>
          </div>
      </div>
      </Offcanvas>

      {/* FULL WALA OFFCANVAS */}
      <Offcanvas show={BigOpen} className="rounded-e-3xl border-none" onHide={!BigOpen} backdrop={false} scroll={true}  style={{ '--bs-offcanvas-width': '18rem' }}>
        {/* <Offcanvas.Header closeButton></Offcanvas.Header> */}
        <Offcanvas.Body className='p-0'>
           <Link to='/' className='flex items-center no-underline'>
              <img src={img1} alt="" className='w-20' />
              <div className=' text-black font-bold text-xl font-sans'>Gold Studio</div>
            </Link>
          <div className=' cursor-pointer'>
            <div className=" flex-column">
              {navItems.map((val, index) => //curly bracket + backtick = expression
                <div className={`Admin-icon-hover ps-4 py-2 mt-1 ms-2 ${location.pathname == val.url ? 'Admin-selected-sidebar parcha_rang rounded-s-3xl' : null}`} key={index}>
                  <Link to={val.url} className='py-1 no-underline text-black d-flex align-items-center ' >
                    <span className='pe-3 '>{val.icon}</span>
                    <span className=' font-mono text-lg'> {val.name}</span>
                  </Link>
                </div>
)}
            </div>

          </div>
        </Offcanvas.Body>
      </Offcanvas>




    </>
  );
}
