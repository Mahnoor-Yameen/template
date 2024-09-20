import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
    const location = useLocation();

    // Navigation items
    const navItems = [
      {
        tab: 'Product Category',
        url: "/productcategory",
    },
        {
            tab: 'Orders',
            url: "/",
        },
        {
            tab: 'Users',
            url: "/users",
        },
        {
          tab: 'User Queries',
          url: "/queries",
      },
    ];

    return (
        <>
        
        
        <div className=" d-flex justify-content-between align-items-center p-3  ">
        <h2 className='text-light px-2'>Dashboard</h2>
      
      </div>

     

      <ul className="nav flex-column">
        {
          navItems.map((val,index)=> //curly bracket + backtick = expression
          <li className={`nav-item my-1 mx-2 ${location.pathname==val.url ? 'bg-light rounded' : null}`} key={index}>  
          <Link to={val.url} className='nav-link d-flex align-items-center gap-2' style={{fontSize:"18px"}}>
          {/* <span>{val.icon}</span> */}
          {val.tab}
          </Link>

        </li>
        
        )
        }
      </ul>
        
        
        </>
    );
}
