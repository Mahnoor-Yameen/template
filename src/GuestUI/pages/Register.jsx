import React, { useState, useContext } from 'react'
import { Navigate, Link, useNavigate } from 'react-router-dom'
// import { doCreateUserWithEmailAndPassword } from '../../Firebase/auth'
import { AccountContextVariable } from '../../GlobalContext/AccountContext';
import Swal from 'sweetalert2';
import { collection, getDocs, addDoc, setDoc, doc, updateDoc, arrayUnion, writeBatch, getDoc } from "firebase/firestore";
import { firestore } from '../../GlobalContext/firebaseConfig';


const Register = () => {

    const { account_state, account_dispatch } = useContext(AccountContextVariable);

    // const navigate = useNavigate()


    // Username, Email, Password, Role, Joining while Registering
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setconfirmPassword] = useState('')
    const [role, setRole] = useState('user')
    const [username, setUsername] = useState('')
    const joining = new Date(Date.now());

    // const [isRegistering, setIsRegistering] = useState(false)    //loader k liye
    const [errorMessage, setErrorMessage] = useState('')
    const [errors, setErrors] = useState({});   //validation

    const validateForm = () => {
        const errors = {};


        if (!email.trim()) {
            errors.email = 'Email is required';
        }
        if (!password.trim()) {
            errors.password = 'Password is required';
        }
        if (!username.trim()) {
            errors.username = 'Username is required';
        }

        setErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const RegisteringFunction = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }
        const payload = {
            email,
            password,
            username,
            role,
            joining
        };

        console.log("payload of Register", payload)


        // -------------------NOW WE WILL ADD THIS USER IN DATA WITH EMAIL AS DOCUMENT ID IN USERS COLLECTION
        try {

            const collectionRef = collection(firestore, "users");

            // NOW WE WILL CHECK EXISTENCE
            const emailDocRef = doc(collectionRef, email);
            const emailDocSnap = await getDoc(emailDocRef);

            // IF ALREADY EXISTS
            if (emailDocSnap.exists()) {

                Swal.fire({
                                title: 'Account Already Exists, Please Login to your account',
                                text: "sorry ",
                                icon: 'warning',
                                confirmButtonText: 'Continue',
                            });
            } 
            
            // NOW IF ACCOUNT DON'T ALREADY EXISTS, WE WILL CREATE NEW USER
            else {
                await setDoc(emailDocRef,  payload );   //User creation 

                Swal.fire({
                    title: 'Account Created SUCCESSFULLY',
                    text: 'Thank You',
                    icon: 'success',
                    confirmButtonText: 'Continue Shopping',
                  }).then(() => {
                    account_dispatch({
                      type: 'LOGIN',
                      role: role,
                      email: email,
                      joining: joining,
                      username:username,
                    });
                  })


            }



        } catch (error) {  // FIRST TRY CATCH FOR COLLECTION REFERNCE


        }





        // fb
        // if (!isRegistering) {
        //     setIsRegistering(true);
        //     try {
        //         // successfull signing
        //         await doCreateUserWithEmailAndPassword(email, password);
        //         // You can add an alert here

        //         if (email === 'admin@gmail.com') {
        //             account_dispatch({
        //                 type: 'LOGIN',
        //                 token: 'admin',
        //                 userDetails: payload,
        //             });

        //         } else {

        //             account_dispatch({
        //                 type: 'LOGIN',
        //                 token: 'user',
        //                 userDetails: payload,
        //             });

        //         }

        //         Swal.fire({
        //             title: 'ACCOUNT CREATED SUCCESSFULLY',
        //             text: 'Thank You',
        //             icon: 'success',
        //             confirmButtonText: 'Continue Shopping',
        //         });


        //     } catch (error) {
        //         setErrorMessage(error.message);

        //         console.log(error)
        //         Swal.fire({
        //             title: 'Sorry, Account Not Created',
        //             text: error,
        //             icon: 'warning',
        //             confirmButtonText: 'Continue',
        //         });

        //     }
        //     setIsRegistering(false);
        // }
    }

    return (
        <>

                <div className="Color_Light">
                    <div className='container'>
          <p className='pt-5 text-xl fw-bold text-center '>Register!</p>

                    <div className="d-flex justify-content-center">
                        <form
                            onSubmit={RegisteringFunction}
                            className=""
                        >

                            <div className="form-group">
                                <label htmlFor="email" className='my-3'>Email</label>
                                <input type="email" id="email" autoComplete='email' required className="form-control rounded" value={email} onChange={(e) => setEmail(e.target.value)} />
                                {errors.email && <small className="text-danger">{errors.email}</small>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="username" className='my-3'>Username</label>
                                <input type="text" id="username" autoComplete='username' required className="form-control rounded" value={username} onChange={(e) => setUsername(e.target.value)} />
                                {errors.username && <small className="text-danger">{errors.username}</small>}
                            </div>



                            <div className="form-group">
                                <label className="text-sm text-gray-600 font-bold mt-3">
                                    Password
                                </label>
                                <div>

                                    <small className=''>* Should be atleast 8 characters:</small>
                                </div>
                                <input
                                    // disabled={isRegistering}
                                    type="password"
                                    autoComplete='new-password'
                                    required
                                    value={password} onChange={(e) => { setPassword(e.target.value) }}
                                    className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg transition duration-300"
                                />
                                {errors.Password && <small className="text-danger">{errors.Password}</small>}

                            </div>

                            <div>
                                <label className="text-sm text-gray-600 font-bold mt-3">
                                    Confirm Password
                                </label>
                                <input
                                    // disabled={isRegistering}
                                    type="password"
                                    autoComplete='off'
                                    required
                                    value={confirmPassword} onChange={(e) => { setconfirmPassword(e.target.value) }}
                                    className="w-full mt-2 mb-5 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg transition duration-300"
                                />
                            </div>



                          


                            <button
                type="submit"
                className='bg-amber-300 py-3'
              >
                Register
                {/* {isSigningIn ? 'Logging In...' : 'Log In'} */}
              </button>
                            <div className="text-sm text-center my-5">
                                Already have an account? {'   '}
                                <Link to={'/login'} className="text-center text-dark no-underline hover:underline font-bold">Login</Link>
                            </div>
                        </form>
                    </div>
                </div>
                </div>
        </>
    )
}

export default Register