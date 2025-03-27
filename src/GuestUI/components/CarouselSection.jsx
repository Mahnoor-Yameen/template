import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import img1 from "./../../IMAGES/BannerImages/b1.jpg"
import img2 from "./../../IMAGES/BannerImages/b2.jpg"
import img3 from "./../../IMAGES/BannerImages/b3.jpg"
import { Link } from 'react-router-dom';


export default function CarouselSection() {
  return (
    <>
<Carousel data-bs-theme="dark" className='border-t-2 border-black mt-1 mx-1 '>


  {/*--------------------------------------- first image */}
  <Carousel.Item  >
    <Carousel.Caption className='d-none d-md-block bg-slate-800 rounded-2xl bg-opacity-70'>
      {/* Hidden on screens smaller than md (768px) */}
      <div className='d-flex justify-content-center align-items-center text-center mb-14 mr-14'>
        <Link to="/hairdresser" className='text-decoration-none'>
          <h5 className="text-white text-uppercase ">Welcome To Gold Hair & Beauty Studio</h5>
          <h1 className="text-white mb-4">Hair Dressing Section</h1>
          <span  className="btn btn-light">Book Here</span>
        </Link>
      </div>
    </Carousel.Caption>
    <img className="d-block w-100 border object-cover" src={img1} alt="First slide" style={{ maxHeight: "500px"}} />
  </Carousel.Item>

  {/*----------------------------------------------------------- second image */}
  <Carousel.Item >
    <img className="d-block w-100 object-cover" src={img2} alt="Second slide" style={{ maxHeight: "500px"}}/>
    <Carousel.Caption className='d-none d-md-block bg-slate-800 rounded-2xl bg-opacity-70'>
      {/* Hidden on screens smaller than md (768px) */}
      <div className='d-flex justify-content-center align-items-center text-center mb-14 mr-14'>
        <Link to="/section" className='text-decoration-none' >
          <h5 className="text-white text-uppercase ">Welcome To Gold Studio</h5>
          <h1 className="text-white mb-4">Online Store</h1>
          <span  className="btn btn-light">Tap Here</span>
        </Link>
      </div>
    </Carousel.Caption>
  </Carousel.Item>





    {/*-------------------------------------------------- Third image */}
<Carousel.Item  >
<Carousel.Caption className='d-none d-md-block bg-slate-800 rounded-2xl bg-opacity-70'>
  {/* Hidden on screens smaller than md (768px) */}
  <div className='d-flex justify-content-center align-items-center mb-14 mr-14 text-center' >
    <Link to="/hairdresser" className='text-decoration-none'>
      <h5 className="text-white text-uppercase ">Welcome To Gold Hair & Beauty Studio</h5>
      <h1 className="text-white mb-4">Hair Dressing Section</h1>
      <span  className="btn btn-light">Book Here</span>
    </Link>
  </div>
</Carousel.Caption >
<img className="d-block w-100 border object-cover" src={img3} alt="First slide" style={{ maxHeight: "500px" }}/>
</Carousel.Item>
</Carousel>

    </>
  )
}
