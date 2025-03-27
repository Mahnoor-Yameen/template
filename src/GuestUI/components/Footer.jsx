import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from 'react-router-dom';


export default function Footer() {


  return (
    <>
        {/* Hello world */}
        <div className="container-fluid text-dark medium_rang py-5">
          <div className="container py-5">
            <div className="row">
              <div className="col-lg-6 col-md-6">
                <h3 className="text-dark mb-4">GOLD STUDIO</h3>
                <div className="mb-2 flex">
                  <FaLocationDot size={20} />
                  <span>Unit 46, Vicarage Field, Ripple Road, Barking, England, IG11 8DG</span>
                </div>
                <div className="d-flex pt-2"></div>
              </div>

              <div className="col-lg-6 col-md-6">
                <div className="col-0 col-sm-0 col-md-3 col-lg-3 col-xl-3 d-none d-sm-none d-md-inline">
                  <h3>Support:</h3>

                  <div>
                    <Link className="text-decoration-none text-dark" to="/contactus">Contact Us</Link></div>
                  <div>
                    <Link className="text-decoration-none text-dark" to="/section">  Our Services</Link>
                  </div>
                  <div>
                    <a className="text-decoration-none flex text-dark" target='_blank' href='https://www.instagram.com/gold_luxury_hair?igsh=MW04ZmQybXVkbWxseA=='>
                      <span>Our Social Media:</span>
                       <FaInstagram className="mx-2" size={20}/>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <hr />
            <div className="d-flex justify-content-center align-items-center">
              <div>
                <div>Power by <a href="http://easylink.pk/"  target='_blank' className='text-decoration-none text-dark'>EASYLINK.pk</a></div>
              <div>Contact EasyLink: +92 311 1088938</div>
              </div>

            </div>
          </div>
        </div>
    </>
  )
}
