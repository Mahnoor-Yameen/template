import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Cartlogooffcanvas from './Cartlogooffcanvas';
import Dropdown from 'react-bootstrap/Dropdown';
import { FaUser } from "react-icons/fa";
import { Link } from 'react-router-dom';



export default function NavGuest() {
  return (
    <>
      <Navbar expand="lg" sticky="top" className="Color_Dark" >
        <Container >
          <Navbar.Brand href="">
            <Link to="/"  className="m-0 text-dark fw-bold font-serif no-underline text-4xl" >Gold Hair & Beauty Studio</Link>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav my-2" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto flex align-items-center">

              {/* dropdown 1 */}
              <Dropdown>
                <Dropdown.Toggle variant="" id="dropdown-basic" style={{fontWeight:"bold"}}>
                  Store
                </Dropdown.Toggle>
                <Dropdown.Menu style={{ backgroundColor: "#ffeaa9" }}>
                  <Dropdown.Item href="#/action-1"><Link className='fw-bold text-dark no-underline' to="/hairextension" >Hair Extension</Link></Dropdown.Item>
                  <Dropdown.Item href="#/action-1"><Link className='fw-bold text-dark no-underline' to="/hairessential" >Hair Essential</Link></Dropdown.Item>
                  <Dropdown.Item href="#/action-1"><Link className='fw-bold text-dark no-underline' to="/hairunit" >Hair Unit</Link></Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

               {/* dropdown 1 */}
               <Dropdown>
                <Dropdown.Toggle variant="" id="dropdown-basic" style={{fontWeight:"bold"}}>
                  Salon
                </Dropdown.Toggle>
                <Dropdown.Menu style={{ backgroundColor: "#ffeaa9" }}>
                  <Dropdown.Item href="/hairdresser"><Link className='fw-bold text-dark no-underline' to="/hairdresser" >Book At Hairdresser Session</Link></Dropdown.Item>
                  <Dropdown.Item href="/section"><Link className='fw-bold text-dark no-underline' to="/section" >Services</Link></Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

               {/* dropdown 1 */}
               <Dropdown>
                <Dropdown.Toggle variant="" id="dropdown-basic" style={{fontWeight:"bold"}}>
                  Policies
                </Dropdown.Toggle>
                <Dropdown.Menu style={{ backgroundColor: "#ffeaa9" }}>
                  <Dropdown.Item href="refund"><Link className='fw-bold text-dark no-underline' to="/refund" >Refund</Link></Dropdown.Item>
                  <Dropdown.Item href="privacy"><Link className='fw-bold text-dark no-underline' to="/privacy" >Privacy</Link></Dropdown.Item>
                  <Dropdown.Item href="shipping"><Link className='fw-bold text-dark no-underline' to="/shipping" >Shipping</Link></Dropdown.Item>
                  <Dropdown.Item href="terms"><Link className='fw-bold text-dark no-underline' to="/terms" >T & Cs</Link></Dropdown.Item>

                </Dropdown.Menu>
              </Dropdown>

               {/* dropdown 1 */}
               <Dropdown>
                <Dropdown.Toggle variant="" id="dropdown-basic" style={{fontWeight:"bold"}}>
                  Other
                </Dropdown.Toggle>
                <Dropdown.Menu style={{ backgroundColor: "#ffeaa9" }}>
                  <Dropdown.Item ><Link className='fw-bold text-dark no-underline' to="/blog">Blog</Link></Dropdown.Item>
                  <Dropdown.Item ><Link className='fw-bold text-dark no-underline' to="/contactus" >Contact Us</Link></Dropdown.Item>

                </Dropdown.Menu>
              </Dropdown>
              <Dropdown>
                <Dropdown.Toggle variant="" id="dropdown-basic fw-bold"  >
                
            <FaUser  className=' d-inline text-xl' />
                </Dropdown.Toggle>
                <Dropdown.Menu style={{ backgroundColor: "#ffeaa9" }} >

                  <Dropdown.Item ><Link className='fw-bold text-dark no-underline' to="/login" >Log In</Link></Dropdown.Item>
                  <Dropdown.Item ><Link className='fw-bold text-dark no-underline ' to="/register" >Register</Link></Dropdown.Item>

                </Dropdown.Menu>
              </Dropdown>




              {/* icon of account */}
<button className='btn btn-dark my-3'><Link to="/searchinput" className='text-decoration-none text-light'>Search</Link></button>

            {/* <FaUser style={{fontSize:"20px"}} className='mx-3'/> */}

              <Cartlogooffcanvas />
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>



    </>
  )
}
