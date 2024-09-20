import React, { useState, useContext, useEffect } from 'react'

import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Collapse from 'react-bootstrap/Collapse';
import { FaRegTrashAlt } from "react-icons/fa";
import { CartContextVariable } from './../../GlobalContext/CartContext';   //likhna baki
import { AccountContextVariable } from './../../GlobalContext/AccountContext';
import { OrderContextVariable } from "./../../GlobalContext/OrderContext";
import { firestore } from '../../GlobalContext/firebaseConfig';
import { collection, getDocs, addDoc, setDoc, doc, updateDoc, arrayUnion, writeBatch, getDoc } from "firebase/firestore";
import imgforservice from "./../../IMAGES/ServicesImages/img1.jpg"
import Swal from 'sweetalert2'
export default function Payment() {

  // ----------------------------------------CONTEXTS
  const { cart_state, cart_dispatch } = useContext(CartContextVariable)
  const { orderDetails, updateOrderDetails } = useContext(OrderContextVariable);
  const { account_state, login_dispatch } = useContext(AccountContextVariable);

  // ------------------------------------------BASIC DATA
  const [fee, setfee] = useState('')                          //Delivery fee setup in order function
  const [CardNumber, setCardNumber] = useState('')            //PAYMENT:  CREDIT CARD 
  const [NameOnCard, setNameOnCard] = useState('')            //PAYMENT:  CREDIT CARD
  const [CardExpiryDate, setCardExpiryDate] = useState('')    //PAYMENT:  CREDIT CARD
  const [SecurityCode, setSecurityCode] = useState('')        //PAYMENT:  CREDIT CARD
  const [BCompany, BsetCompany] = useState('')                //PAYMENT: BILLING
  const [BCountry, BsetCountry] = useState('')                //PAYMENT: BILLING
  const [BAddress, BsetAddress] = useState('')                //PAYMENT: BILLING
  const [BFname, BsetFname] = useState('')                    //PAYMENT: BILLING
  const [BLname, BsetLname] = useState('')                    //PAYMENT: BILLING
  const [BApartment, BsetApartment] = useState('')            //PAYMENT: BILLING
  const [BCity, BsetCity] = useState('')                      //PAYMENT: BILLING
  const [BPostalCode, BsetPostalCode] = useState('')          //PAYMENT: BILLING
  const [BPhone, BsetPhone] = useState('')                    //PAYMENT: BILLING

  const [Company, setCompany] = useState('')            //Delivery:  Shipping
  const [Country, setCountry] = useState('')            //Delivery:  Shipping
  const [Address, setAddress] = useState('')            //Delivery:  Shipping
  const [Fname, setFname] = useState('')                //Delivery:  Shipping
  const [Lname, setLname] = useState('')                //Delivery:  Shipping
  const [Apartment, setApartment] = useState('')        //Delivery:  Shipping
  const [City, setCity] = useState('')                  //Delivery:  Shipping
  const [PostalCode, setPostalCode] = useState('')      //Delivery:  Shipping
  const [Phone, setPhone] = useState('')                //Delivery:  Shipping
  const [orderid, setOrderid] = useState('');
  const [errors, setErrors] = useState({});     //validation k liye
  const [totalPayment, setTotalPayment] = useState(0);   // for order summary




  // -------------------------------------------DELIVERY WORKS (pickup,shipping)
  const [DeliveryMode, setDeliveryMode] = useState(null);
  const ButtonDeliveryMode = (selectedDeliveryMode) => {
    setDeliveryMode(selectedDeliveryMode); // Update mode based on the selected option
  };

  // --------------------------------------------PAYMENT WORKS

  // ---------Credit Card / COD
  const [PaymentMode, setPaymentMode] = useState(null);
  const ButtonPaymentMode = (selectedPaymentMode) => {
    setPaymentMode(selectedPaymentMode); // Update mode based on the selected option
  };

  // --------In COD:   Shipping/ Billing
  const [PaymentAddress, setPaymentAddress] = useState(null);
  const ButtonPaymentAddress = (selectedPaymentAddress) => {
    setPaymentAddress(selectedPaymentAddress); // Update mode based on the selected option
  };


  // ----------------------------------------VALIDATIONS

  const validateForm = () => {
    const errors = {};

    // ------- Payment Address validation

    if (PaymentAddress === 'billing' && !BCompany.trim()) {
      errors.BCompany = 'Company is required';
    }
    if (PaymentAddress === 'billing' && !BCountry.trim()) {
      errors.BCountry = 'Country is required';
    }
    if (PaymentAddress === 'billing' && !BAddress.trim()) {
      errors.BAddress = 'Address is required';
    }
    if (PaymentAddress === 'billing' && !BFname.trim()) {
      errors.BFname = 'First Name is required';
    }
    if (PaymentAddress === 'billing' && !BLname.trim()) {
      errors.BLname = 'Last Name is required';
    }
    if (PaymentAddress === 'billing' && !BApartment.trim()) {
      errors.BApartment = 'Apartment is required';
    }
    if (PaymentAddress === 'billing' && !BCity.trim()) {
      errors.BCity = 'City is required';
    }
    if (PaymentAddress === 'billing' && !BPostalCode.trim()) {
      errors.BPostalCode = 'Postal Code is required';
    }
    if (PaymentAddress === 'billing' && !BPhone.trim()) {
      errors.BPhone = 'Phone is required';
    }
    // CREDIT CARD
    if (PaymentMode === 'creditcard' && !CardNumber.trim()) {
      errors.CardNumber = 'Card Number is required';
    }
    if (PaymentMode === 'creditcard' && !NameOnCard.trim()) {
      errors.NameOnCard = 'Name on Card is required';
    }
    if (PaymentMode === 'creditcard' && !CardExpiryDate.trim()) {
      errors.CardExpiryDate = 'Expiry Date is required';
    }
    if (PaymentMode === 'creditcard' && !SecurityCode.trim()) {
      errors.SecurityCode = 'Security Code is required';
    }

    // --------------------------------------DELIVERY VALIDATION
    if (DeliveryMode === 'shipping' && !Company.trim()) {
      errors.Company = 'Company is required';
    }
    if (DeliveryMode === 'shipping' && !Country.trim()) {
      errors.Country = 'Country is required';
    }
    if (DeliveryMode === 'shipping' && !Address.trim()) {
      errors.Address = 'Address is required';
    }
    if (DeliveryMode === 'shipping' && !Fname.trim()) {
      errors.Fname = 'First Name is required';
    }
    if (DeliveryMode === 'shipping' && !Lname.trim()) {
      errors.Lname = 'Last Name is required';
    }
    if (DeliveryMode === 'shipping' && !Apartment.trim()) {
      errors.Apartment = 'Apartment is required';
    }
    if (DeliveryMode === 'shipping' && !City.trim()) {
      errors.City = 'City is required';
    }
    if (DeliveryMode === 'shipping' && !PostalCode.trim()) {
      errors.PostalCode = 'Postal Code is required';
    }
    if (DeliveryMode === 'shipping' && !Phone.trim()) {
      errors.Phone = 'Phone is required';
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };


  // -------------------------------------TOTAL SUMMARY
  useEffect(() => {

    const total = cart_state.cart.reduce((accumulator, product) => accumulator + (product.sign * product.ProductQuantity), 0)
    setTotalPayment(total)

    if (DeliveryMode == 'pickup') {
      setTotalPayment(total)
    }
    else { setTotalPayment(total + 3.99) }

  }, [cart_state, DeliveryMode]);


  // ---------------------------------------------ORDER FORM
  const OrderFormSubmission = async (e) => {
    // ---------Form clarity and validation
    e.preventDefault()
    if (!validateForm()) {
      return;
    }

    // DELIVERY FEE SETUP
    if (DeliveryMode == 'pickup') {
      setfee("0")
    }
    else { setfee("3.99") }


    // NOW MAKING PAYLOAD 

    const payload = {
      AccountEmail: account_state.email,
      DeliveryMode,   //   shipping /pickup
      PaymentMode,  //     credit card / cod
      PaymentAddress,  //  shipping/billing
      totalPayment,
      CardNumber,
      NameOnCard,
      CardExpiryDate,
      SecurityCode,
      BCompany,
      BCountry,
      BAddress,
      BFname,
      BLname,
      BApartment,
      BCity,
      BPostalCode,
      BPhone,
      Company,
      Country,
      Address,
      Fname,
      Lname,
      Apartment,
      City,
      PostalCode,
      Phone,
      fee,
      cart: cart_state.cart,
      Date: new Date()
    }

    if (account_state.role === 'user') {

      updateOrderDetails(payload);


      try {


        // step 1 doc creation
        try {


          // WORKING OF ORDER DATABASE
          const collectionRef = collection(firestore, "order");
          const docRef = await addDoc(collectionRef, {})
          const docId = docRef.id;
          setOrderid(docId)
          const batch = writeBatch(firestore);
          batch.update(docRef, payload);

          await batch.commit();



          // WORKING OF ID DATABASE
          // hum check kr rhy k wo email id exist krti hai to ushi email main ek or order place krdain otherwise new email add hojayegi
          
          const OrderIdDB = collection(firestore, "orderids");


          // Check if a document with the user's email already exists in the orderids collection
          const emailDocRef = doc(OrderIdDB, account_state.email);
          const emailDocSnap = await getDoc(emailDocRef);

          if (emailDocSnap.exists()) {
            // If the document exists, update it with the new order ID
            await updateDoc(emailDocRef, { orderId: arrayUnion(docId) });
          } else {
            // If the document doesn't exist, create a new document with the user's email and the order ID
            await setDoc(emailDocRef, { orderId: [docId] });
          }







          Swal.fire({
            title: 'ORDER PLACED SUCCESSFULLY, YOUR ORDER ID:',
            text: `Your ORDER ID is: ${docId}`,
            icon: 'success',
            confirmButtonText: 'Continue Shopping'
          }).then(() => {
            window.location.href = '/'; 
          });



        } catch (error) {
          console.error("Error adding document: ", error);
        }


      } catch (error) {
        console.error("Error adding cart items:", error);
        Swal.fire({
          title: error,
          text: 'An error occurred while placing the order. Please try again later.',
          icon: 'error',
          confirmButtonText: 'OK'
        });
      }
    }

    else {
      Swal.fire({
        title: 'ORDER NOT PLACED ',
        text: 'CREATE AN ACCOUNT FIRST',
        icon: 'error',
        confirmButtonText: 'Create Account'
      }).then(() => {
        // Redirect to the sign-up page
        window.location.href = '/register'; // Replace '/signup' with the actual sign-up page route
      });


    }



  }
  return (
    <>


      <div className="Color_Light">
        <div className="container">

          {/* MAIN HEADING */}
          <div className="container mb-5 pt-3">
            <h1 className='text-center'>Order Details:</h1>
            <hr />
          </div>

          {/* ORDER FORM */}

          <div className='flex justify-center'>
            <form onSubmit={OrderFormSubmission}>

              {/* DELIVERY SETTINGS */}
              <div>
                <p className='fw-bold text-xl'>Delivery Options:</p>

                {/* ----------------------------FOR SHIPPING */}
                <Button onClick={() => ButtonDeliveryMode('shipping')}
                  className={`btn btn-outline-warning text-dark ${DeliveryMode === 'shipping' ? 'btn-warning' : 'btn-light'} my-2 p-3`}
                >Shipping {DeliveryMode === 'shipping' && <span>&#10003;</span>}</Button>

                <Collapse in={DeliveryMode === 'shipping'}>
                  <div id="shipping-collapse">
                    <div>
                      <p className='fw-bold'>Delivery Charges will be Calculated:</p>
                      <input type="text" placeholder='Country/Region' className='my-1 rounded px-1' value={Country} onChange={(e) => setCountry(e.target.value)} />
                      {errors.Country && <small className="text-danger">{errors.Country}</small>}

                      <input type="text" placeholder='First name' className='my-1 rounded px-1' value={Fname} onChange={(e) => setFname(e.target.value)} />
                      {errors.Fname && <small className="text-danger">{errors.Fname}</small>}

                      <input type="text" placeholder='Last Name' className='my-1 rounded px-1' value={Lname} onChange={(e) => setLname(e.target.value)} />
                      {errors.Lname && <small className="text-danger">{errors.Lname}</small>}

                      <input type="text" placeholder='Company (optional)' className='my-1 rounded px-1' value={Company} onChange={(e) => setCompany(e.target.value)} />
                      {errors.Company && <small className="text-danger">{errors.Company}</small>}

                      <input type="text" placeholder='Address' className='my-1 rounded px-1' value={Address} onChange={(e) => setAddress(e.target.value)} />
                      {errors.Address && <small className="text-danger">{errors.Address}</small>}

                      <input type="text" placeholder='Apartment, suite, etc.' className='my-1 rounded px-1' value={Apartment} onChange={(e) => setApartment(e.target.value)} />
                      {errors.Apartment && <small className="text-danger">{errors.Apartment}</small>}

                      <input type="text" placeholder='City' className='my-1 rounded px-1' value={City} onChange={(e) => setCity(e.target.value)} />
                      {errors.City && <small className="text-danger">{errors.City}</small>}

                      <input type="text" placeholder='Postal code' className='my-1 rounded px-1' value={PostalCode} onChange={(e) => setPostalCode(e.target.value)} />
                      {errors.PostalCode && <small className="text-danger">{errors.PostalCode}</small>}

                      <input type="text" placeholder='Phone' className='my-1 rounded px-1' value={Phone} onChange={(e) => setPhone(e.target.value)} />
                      {errors.Phone && <small className="text-danger">{errors.Phone}</small>}

                    </div>
                  </div>
                </Collapse>

                {/* ------------------------------FOR PICKUP */}
                <Button onClick={() => ButtonDeliveryMode('pickup')}
                  className={`btn btn-outline-warning text-dark ${DeliveryMode === 'pickup' ? 'btn-warning' : 'btn-light'} my-2 p-3`}
                >Pick Up {DeliveryMode === 'pickup' && <span>&#10003;</span>}</Button>


                <Collapse in={DeliveryMode === 'pickup'}>
                  <div id="pickup-collapse">
                    <Card className='my-1 cursor-pointer' >
                      <Card.Body>
                        <Card.Title>Location:</Card.Title>
                        <Card.Text>
                          21 East St. Barkings. Usually ready in 2 to 4 days
                          <p>Fee: Free</p>
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  </div>
                </Collapse>
              </div>

              {/* ------------------------------------------------------------------------------------------------ */}
              {/* PAYMENT SETTING */}
              <div>
                <p className='fw-bold text-xl'>Payment Options</p>

                {/* ------------------------For Credit Card */}
                <Button
                  onClick={() => ButtonPaymentMode('creditcard')} // Set mode to 'shipping' when Shipping button is clicked
                  className={`btn btn-outline-warning text-dark ${PaymentMode === 'creditcard' ? 'btn-warning' : 'btn-light'} my-2 p-3`}>
                  Credit Card {PaymentMode === 'creditcard' && <span>&#10003;</span>}
                </Button>
                <Collapse in={PaymentMode === 'creditcard'}>
                  <div id="creditcard-collapse">
                    <div>
                      <p className='fw-bold'>Delivery Charges will be Calculated:</p>
                      <input type="text" placeholder='Card Number' className='my-1 rounded px-1' value={CardNumber} onChange={(e) => setCardNumber(e.target.value)} />
                      {errors.CardNumber && <small className="text-danger">{errors.CardNumber}</small>}

                      <input type="text" placeholder='Expiry Date (MM/YY)' className='my-1 rounded px-1' value={CardExpiryDate} onChange={(e) => setCardExpiryDate(e.target.value)} />
                      {errors.CardExpiryDate && <small className="text-danger">{errors.CardExpiryDate}</small>}

                      <input type="text" placeholder='Security Code' className='my-1 rounded px-1' value={SecurityCode} onChange={(e) => setSecurityCode(e.target.value)} />
                      {errors.SecurityCode && <small className="text-danger">{errors.SecurityCode}</small>}

                      <input type="text" placeholder='Name On Card' className='my-1 rounded px-1' value={NameOnCard} onChange={(e) => setNameOnCard(e.target.value)} />
                      {errors.NameOnCard && <small className="text-danger">{errors.NameOnCard}</small>}
                    </div>
                  </div>
                </Collapse>


                {/* ----------------------------For COD */}
                <Button onClick={() => ButtonPaymentMode('cod')}
                  className={`btn btn-outline-warning text-dark ${PaymentMode === 'cod' ? 'btn-warning' : 'btn-light'} my-2 p-3`}
                >Cash On Delivery {PaymentMode === 'cod' && <span>&#10003;</span>}</Button>


                <Collapse in={PaymentMode === 'cod'}>
                  <div id="cod-collapse">

                    {/* NOW GIVING OPTIONS SAME AS SHIPPING ADDRESS OR BILLING ADDRESS */}
                    <div>
                      {/* FOR SAME AS SHIPPING */}
                      <p className="fw-bold">Select Anyone:</p>
                      <p className='cursor-pointer' onClick={() => ButtonPaymentAddress('shipping')}>Same as shipping address: {PaymentAddress === 'shipping' && <span>&#10003;</span>}</p>
                      {/* FOR BILLING ADDRESS */}
                      <div className='cursor-pointer' onClick={() => ButtonPaymentAddress('billing')}>Fill Billing Address: {PaymentAddress === 'billing' && <span>&#10003;</span>}</div>
                      <Collapse in={PaymentAddress === 'billing'}>
                        <div id="billing-collapse">
                          <div>
                            <input type="text" placeholder='Country/Region' className='my-1 rounded' value={BCountry} onChange={(e) => BsetCountry(e.target.value)} />
                            {errors.BCountry && <small className="text-danger">{errors.BCountry}</small>}

                            <input type="text" placeholder='First name' className='my-1 rounded' value={BFname} onChange={(e) => BsetFname(e.target.value)} />
                            {errors.BFname && <small className="text-danger">{errors.BFname}</small>}

                            <input type="text" placeholder='Last Name' className='my-1 rounded' value={BLname} onChange={(e) => BsetLname(e.target.value)} />
                            {errors.BLname && <small className="text-danger">{errors.BLname}</small>}

                            <input type="text" placeholder='Company (optional)' className='my-1 rounded' value={BCompany} onChange={(e) => BsetCompany(e.target.value)} />
                            {errors.BCompany && <small className="text-danger">{errors.BCompany}</small>}

                            <input type="text" placeholder='Address' className='my-1 rounded' value={BAddress} onChange={(e) => BsetAddress(e.target.value)} />
                            {errors.BAddress && <small className="text-danger">{errors.BAddress}</small>}

                            <input type="text" placeholder='Apartment, suite, etc.' className='my-1 rounded' value={BApartment} onChange={(e) => BsetApartment(e.target.value)} />
                            {errors.BApartment && <small className="text-danger">{errors.BApartment}</small>}

                            <input type="text" placeholder='City' className='my-1 rounded' value={BCity} onChange={(e) => BsetCity(e.target.value)} />
                            {errors.BCity && <small className="text-danger">{errors.BCity}</small>}

                            <input type="text" placeholder='Postal code' className='my-1 rounded' value={BPostalCode} onChange={(e) => BsetPostalCode(e.target.value)} />
                            {errors.BPostalCode && <small className="text-danger">{errors.BPostalCode}</small>}

                            <input type="text" placeholder='Phone' className='my-1 rounded' value={BPhone} onChange={(e) => BsetPhone(e.target.value)} />
                            {errors.BPhone && <small className="text-danger">{errors.BPhone}</small>}
                          </div>
                        </div>
                      </Collapse>



                    </div>
                  </div>
                </Collapse>




                <div>

                </div>


              </div>


              {/* TOTAL SUMMARY SETTING*/}

              <div>
                <hr />
                <h3>Total Amount With Shipping Charges:</h3>
                <h3>{totalPayment}</h3>
              </div>


              {/* FORM SUBMISSION */}

              <button className='text-decorations-none  btn btn-dark p-5 my-3 text-xl fw-bold'>Confirm Order</button>



            </form>
          </div>



         



        </div>
      </div>

    </>
  )
}
