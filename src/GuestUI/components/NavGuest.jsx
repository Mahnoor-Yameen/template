import React, { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Cartlogooffcanvas from './Cartlogooffcanvas';
import Searchbar from './Searchbar';
import Dropdown from 'react-bootstrap/Dropdown';
import { FaUser } from "react-icons/fa";
import { Link } from 'react-router-dom';
//             FIRESTORE
import { collection, getDocs } from "firebase/firestore";
import { firestore } from "../../GlobalContext/firebaseConfig";


export default function NavGuest() {

  const [AllProductCategory, setAllProductCategory] = useState([])

  useEffect(() => {
    const getAllProductCategoryFromFirestore = async () => {
      try {
        // collection reference for all categories
        const colRef = collection(firestore, "productcategory");
        getDocs(colRef).then((snapshot) => {
          // console.log(snapshot.docs);
          let ProductCategory = []
          snapshot.docs.forEach((doc) => {
            ProductCategory.push({ ...doc.data(), id: doc.id })
          })
          setAllProductCategory(ProductCategory)
          console.log(ProductCategory)
          return ProductCategory;
        })
          .catch((err) => { console.log(err) })
      } catch (error) { throw new Error("Error fetching product categories: " + error.message) }
    }
    getAllProductCategoryFromFirestore()
  }, [])

  return (
    <>
      <Navbar expand="lg" sticky="top" className=" medium_rang" >
        <Container >
          <Navbar.Brand href="">
            <Link to="/" className="m-0 text-dark fw-bold font-serif no-underline text-3xl" >STORE.</Link>
          </Navbar.Brand>

          {/* SEARCHBAR Component*/}
          <Searchbar />


          <Navbar.Toggle aria-controls="basic-navbar-nav my-2" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto flex align-items-center">

              {/* dropdown 1 */}
              <Dropdown >
                <Dropdown.Toggle variant="" id="dropdown-basic" style={{ fontWeight: "bold" }}>
                  Store
                </Dropdown.Toggle>
                  <Dropdown.Menu  style={{ backgroundColor: "#ffeaa9" }}>
                {AllProductCategory?.map((value, index) =>
                    <Dropdown.Item key={index} href="#/action-1">
                      <Link className='fw-bold text-dark no-underline' to={`/${value.ProductCategoryName.replace(/\s+/g, '').toLowerCase()}`} >{value.ProductCategoryName}</Link>
                    </Dropdown.Item>
                  )}
                  </Dropdown.Menu>

              </Dropdown>

              {/* dropdown 1 */}
              <Dropdown>
                <Dropdown.Toggle variant="" id="dropdown-basic" style={{ fontWeight: "bold" }}>
                  Bookings
                </Dropdown.Toggle>
                <Dropdown.Menu style={{ backgroundColor: "#ffeaa9" }}>
                  <Dropdown.Item href="/hairdresser"><Link className='fw-bold text-dark no-underline' to="/hairdresser" >Book At Hairdresser Session</Link></Dropdown.Item>
                  <Dropdown.Item href="/section"><Link className='fw-bold text-dark no-underline' to="/section" >Services</Link></Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

              {/* dropdown 1 */}
              <Dropdown>
                <Dropdown.Toggle variant="" id="dropdown-basic" style={{ fontWeight: "bold" }}>
                  Policies
                </Dropdown.Toggle>
                <Dropdown.Menu style={{ backgroundColor: "#ffeaa9" }}>
                  <Dropdown.Item href="refund"><Link className='fw-bold text-dark no-underline' to="/refund" >Refund</Link></Dropdown.Item>
                  <Dropdown.Item href="privacy"><Link className='fw-bold text-dark no-underline' to="/privacy" >Privacy</Link></Dropdown.Item>
                  <Dropdown.Item href="shipping"><Link className='fw-bold text-dark no-underline' to="/shipping" >Shipping</Link></Dropdown.Item>
                  <Dropdown.Item href="terms"><Link className='fw-bold text-dark no-underline' to="/terms" >T & Cs</Link></Dropdown.Item>
                  <Dropdown.Item ><Link className='fw-bold text-dark no-underline' to="/blog">Blog</Link></Dropdown.Item>
                  <Dropdown.Item ><Link className='fw-bold text-dark no-underline' to="/contactus" >Contact Us</Link></Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>


              <Dropdown>
                <Dropdown.Toggle variant="" id="dropdown-basic fw-bold"  >

                  <FaUser className=' d-inline text-xl' />
                </Dropdown.Toggle>
                <Dropdown.Menu style={{ backgroundColor: "#ffeaa9" }} >
                  <Dropdown.Item ><Link className='fw-bold text-dark no-underline' to="/login" >Log In</Link></Dropdown.Item>
                  <Dropdown.Item ><Link className='fw-bold text-dark no-underline ' to="/register" >Register</Link></Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              <Cartlogooffcanvas />
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>



    </>
  )
}
