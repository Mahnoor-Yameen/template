import React, { useState, useContext } from 'react'
import { Navigate, Link } from 'react-router-dom'
// import { doSignInWithEmailAndPassword, doSignInWithGoogle } from '../../Firebase/auth'
import { AccountContextVariable } from './../../GlobalContext/AccountContext';
import Swal from 'sweetalert2';
import { firestore } from '../../GlobalContext/firebaseConfig';
import { collection, getDocs, addDoc, setDoc, doc, updateDoc, arrayUnion, writeBatch, getDoc } from "firebase/firestore";


const Login = () => {
  const { account_state, account_dispatch } = useContext(AccountContextVariable);


  const validateForm = () => {
    const errors = {};


    if (!email.trim()) {
      errors.email = 'Email is required';
    }
    if (!password.trim()) {
      errors.password = 'Password is required';
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };


  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSigningIn, setIsSigningIn] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [errors, setErrors] = useState({});   //validation


  // console.log(login_state.userDetails,"")


  const LoginFunction = async (e) => {
    e.preventDefault();


    if (!validateForm()) {
      return;
    }


    const payload = {
      email,
      password,
    }



    console.log(payload)


    try {
      // NOW FINDING THIS EMAIL IN THE USERS COLLECTION   --EMAIL FINDING
      // NOW WE WILL GET ALL DATA OF THAT EMAIL DOC
      // MATCHING PASSWORDS
      // IF MATCHED THEN SEE ROLE AND SEND ROLE TO CONTEXT 


      // ------------------------------------------ EMAIL EXISTENCE CHECKING
      const collectionRef = collection(firestore, "users");

      const emailDocRef = doc(collectionRef, email);
      const emailDocData = await getDoc(emailDocRef);

      if (emailDocData.exists()) {
        // --------------------------------EMAIL EXISTS
        console.log("EMAIL EXISTS")
        // ------------------NOW FETCH DATA OF THAT EMAIL
        const ReceivedData = emailDocData.data()
        console.log(ReceivedData)

        // ---------------NOW MATCHING PASSWORDS

        if (ReceivedData.password === password) {
          console.log("password matched")

          // Now send reciveData ka role context pe dispatch krdo


          Swal.fire({
            title: 'Logged In SUCCESSFULLY',
            text: 'Thank You',
            icon: 'success',
            confirmButtonText: 'Continue Shopping',
          }).then(() => {
            account_dispatch({
              type: 'LOGIN',
              role: ReceivedData.role,
              email: ReceivedData.email,
              joining: ReceivedData.joining,
              username: ReceivedData.username,
            });
          })
        }
        else {
          console.log("password not matching")
          Swal.fire({
            title: 'Incorrect Password',
            text: error,
            icon: 'warning',
            confirmButtonText: 'Continue',
          });
        }


      } else {
        console.log("Account doesn't Exists, Please create an account")
      }


    } catch (error) {

    }
    //                 });
    //             } else {

    //                 
    // console.log(account_state.email,"after user email")
    //             }

    //             Swal.fire({
    //                 title: 'Logged In SUCCESSFULLY',
    //                 text: 'Thank You',
    //                 icon: 'success',
    //                 confirmButtonText: 'Continue Shopping',
    //             });


    //         } catch (error) {
    //             setErrorMessage(error.message);
    //         }
    //         setIsSigningIn(false);
    //     }
    // }

    // const onGoogleSignIn = (e) => {
    //     e.preventDefault()
    //     if (!isSigningIn) {
    //         setIsSigningIn(true)
    //         doSignInWithGoogle().catch(err => {
    //             setIsSigningIn(false)
    //         })
    //     }
  }

  return (

    <div className='Color_Light'>

        <div className="container">
          
          <p className='pt-5 text-xl fw-bold text-center '>WELCOME BACK</p>

          <div className="d-flex justify-content-center">
            <form
              onSubmit={LoginFunction}
              className="space-y-5"

            >
              <div>
                <label className="text-sm text-gray-600 font-bold">
                  Email
                </label>
                <input
                  type="email"
                  // autoComplete='email'
                  required
                  value={email} onChange={(e) => { setEmail(e.target.value) }}
                  className="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg transition duration-300"
                />
                {errors.email && <small className="text-danger">{errors.email}</small>}

              </div>


              <div>
                <label className="text-sm text-gray-600 font-bold my-3">
                  Password
                </label>
                <input
                  type="password"
                  // autoComplete='current-password'
                  required
                  value={password} onChange={(e) => { setPassword(e.target.value) }}
                  className="w-full mb-3 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg transition duration-300"
                />
                {errors.Password && <small className="text-danger">{errors.Password}</small>}

              </div>

              {errorMessage && (
                <span className='text-red-600 font-bold'>{errorMessage}</span>
              )}

              <button
                type="submit"
                className='bg-amber-300 py-3'
              >
                LOGIN
                {/* {isSigningIn ? 'Logging In...' : 'Log In'} */}
              </button>
            </form>
          </div>
          <p className="text-center py-3">Don't have an account? <Link to={'/register'} className="text-dark hover:underline font-bold no-underline "> Register</Link></p>
        </div>
    </div>
  )
}

export default Login