import { React, useState, useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

// img importing
import img1 from "./../../IMAGES/ServicesImages/aesthetic.jpeg"
import img2 from "./../../IMAGES/ServicesImages/eyelash.jpeg"
import img3 from "./../../IMAGES/ServicesImages/dressing.jpg"
import img4 from "./../../IMAGES/ServicesImages/manipedi.jpg"
import img5 from "./../../IMAGES/ServicesImages/hairtrimming.jpeg"
import img6 from "./../../IMAGES/HomePage/category1.jpg"




export default function CategorySection() {

    const[categoryheading,setcategoryheading]=useState([])
const services = [
    {
        Sname:"Hair Dressing",
        type:"CheckOut",
        image:img3
    },
    {
        Sname:"Trimming & Hair Cutting",
        type:"Walk-ins Only",
        image:img5
    }, {
        Sname:"Eyelash Extension & Brows",
        type:"Seats Available",
        image:img2
    }
    ,
     {
        Sname:"Pedicure Treatments",
        type:"Seats Available",
        image:img4
    }
    ,
     {
        Sname:"Manicure Treatments",
        type:"Seats Available",
        image:img6
    }
    , 
    {
        Sname:"Aesthetic Treatments",
        type:"Professional skin treatment",
        image:img1
    },
    

]

useEffect(() => {
    AOS.init({
      offset: 300,
      duration: 500
    });
  
  },[])


    return (
        <>
            

            {/* ek container */}

            <div className="container">

                {/* container has 2 DIVS HEADINGS AND CARD */}
                    <h1 className='font-sans font-bold text-center my-5'>Current Services</h1>
                    <hr />

                <div className="row" data-aos="fade-up" data-aos-duration="1000">
                 {services.map((value,index)=>
                    <div className="col-md-4 my-2 text-center" key={index} >
                        <Link className='text-decoration-none' to={`/section`}>
                        <Card>
                            <Card.Body className='medium_rang'>
                                <img src={value.image} alt="" className='img-fluid rounded-3xl w-100 min-h-64 max-h-64' />
                                   <h3>{value.Sname}</h3>
                                   <p>{value.type}</p>
                                <span >Bookings Open</span> 
                            </Card.Body>
                        </Card>
                        </Link>
                    </div>
                        )}

                </div>
            </div>



        </>
    )
}
