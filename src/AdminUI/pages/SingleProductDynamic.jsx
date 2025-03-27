import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { collection, getDocs,doc, deleteDoc } from "firebase/firestore";
import { firestore, storage } from "../../GlobalContext/firebaseConfig";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import ReactStars from 'react-stars'
import UpdateProductModal from './../components/UpdateProductModal'
import { MdDelete } from 'react-icons/md'
import { useNavigate } from "react-router-dom"; 


export default function SingleProductDynamic() {
    const { product_by_id } = useParams();
    const [Product, setProduct] = useState({})
    const navigate = useNavigate();




    useEffect(() => {

        // product
        const getProductFromFirestore = async () => {
            try {
                // collection reference for all categories
                const colRef = collection(firestore, "product");
                getDocs(colRef).then((snapshot) => {
                    // console.log(snapshot.docs);
                    let selectedProduct = []
                    snapshot.docs.forEach((doc) => {
                        if (doc.id === product_by_id) { selectedProduct = { ...doc.data(), id: doc.id }; }
                    });

                    if (selectedProduct) { setProduct(selectedProduct); }
                })

            } catch (error) { throw new Error("Error fetching product categories: " + error.message) }
        }
        getProductFromFirestore()
    }, [])


    // Delete Product
      const deleteProduct = async (ID) => {
            console.log("inside delete",ID);
            const docRef = doc(firestore, "product", ID);
            await deleteDoc(docRef);
            navigate(-1);
        }
    return (
        <>

            {

                <div className="container mt-5">


                    <div className="row mt-5">
                        <div className="col-md-6  flex flex-col items-center">
                            {/* <img
                                src={Product.ProductThumbnail}
                                alt=""
                                className="mb-5 min-h-96 min-w-96 max-w-96 rounded-lg"
                            />
                            <div className="flex flex-wrap justify-center gap-2">
                                {Product?.ProductImageArray?.map((value, index) => (
                                    <div key={index} className="container w-75">
                                        <img src={value} alt="" className="min-h-24 max-h-24 min-w-24 max-w-24 " />
                                    </div>))}
                            </div> */}

                            <div className="d-flex align-items-center ps-12 mb-5 w-75">
                                <img src={Product?.ProductThumbnail}  id="mainImage" alt="" className="rounded-lg outline-1 outline-slate-600 min-w-80 max-w-80 img-fluid max-h-96 min-h-96 mb-2 border border-sucess img-fluid object-fit-contain"/>
                            </div>

                            <div className='d-flex align-items-center gap-3 border bg-light p-3 '>
                                {
                                    Product?.ProductImageArray?.map((val, index) =>
                                        <div  onClick={(e) => {
                                            document.getElementById("mainImage").src = val;  
                                            document.querySelectorAll(".thumbnail").forEach(el => el.classList.remove("border-danger"));
                                            e.currentTarget.classList.add("border-danger");
                                        }}
                                         key={index} className={ val == val[index] ? ('border border-danger') : null}>
                                            {/* <img className='img-fluid min-h-20 max-h-20 cursor-pointer' src={val} alt={`images${index}`}  /> */}
                                            {val instanceof File ? (
                                            <img className="img-fluid  cursor-pointer min-h-20 max-h-20" src={URL.createObjectURL(val)} alt="" />
                                        ) : (
                                            <img className="img-fluid  cursor-pointer min-h-20 max-h-20" src={val} alt="" />
                                        )}
                                        </div>
                                    )
                                }
                            </div>



                        </div>

                        <div className="col-md-5 ">
                            <div className="container">
                                <div>
                                    <h1>{Product?.ProductName} </h1>
                                    <div className='d-flex'>
                                        <span className='text-danger'>Category:  <span className='text-dark'></span></span>
                                        <div className='border-l-2 border-red-700 h-5  mt-1 mx-2 '></div>
                                        <span className='text-danger'> {Product?.ProductCategoryName} <span className='text-dark'></span></span>
                                    </div>
                                </div>






                                <div className="text-danger mt-2 ">
                                    <h3>Rs: {Product?.ProductPrice}</h3>
                                </div>
                                <div className='d-flex'>
                                    <span className='text-danger'>Rating Stars:  <span className='text-dark'></span></span>
                                    <div className='border-l-2 border-red-700 h-5  mt-1 mx-2 '></div>
                                    <span className='text-danger text-capitalize'> {Product?.ProductReview} <span className='text-dark'></span></span>
                                </div>

                                    <ReactStars
                                        count={5}
                                        size={24}
                                        edit={false}
                                        value={Product?.ProductStar}
                                        color2={'#ffd700'} />
                                <h2 className='text-Dark mt-3'>Description: </h2>
                                <p className='text-secondary'> {Product?.ProductDescription}</p>




                                {/* Buttons for delete and update  */}
                                <UpdateProductModal ID={product_by_id}/>
                                <button className='btn btn-danger w-14' onClick={() => deleteProduct(product_by_id)}><MdDelete fontSize={23} /></button>
                            </div>
                        </div>

                    </div>

                    <div className='mt-5'>
                        <h2>Product Reviews:</h2>
                        {
                            Product?.ProductReview?.map((val, index) =>
                                <div key={index}>
                                    <span className='fw-bold'>{val?.username}</span>
                                    <p>{val}</p>
                                    <hr />
                                </div>
                            )
                        }
                    </div>

                    {/* <div>
                        <div className="form-floating">
                            <textarea
                                className="form-control"
                                placeholder="Leave a comment here"
                                id="floatingTextarea2"
                                style={{ height: 100 }}
                                defaultValue={review}
                                onChange={(e) => setreview(e.target.value)}
                            />
                            <label htmlFor="floatingTextarea2">Comments</label>
                        </div>
                    </div> */}

                    {/* <div className="mt-3">
                        Rate Us:
                        <div className="d-flex align-items-center">
                            <ReactStars
                                count={5}
                                size={24}
                                onChange={ratingChanged}
                                value={rating}
                                color2={'#ffd700'} />

                            <div className='ms-3'>({rating})</div> */}

                    {/* </div>
                    </div>
                    <button className='btn btn-dark my-3' onClick={submitReview}>Submit Reviews</button> */}

                </div>
            }
        </>



    )
}
