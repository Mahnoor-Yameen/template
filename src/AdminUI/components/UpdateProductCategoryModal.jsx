import React, { useState, useEffect } from 'react'
import { GrUpdate } from 'react-icons/gr'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';


//             FIRESTORE
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { firestore } from "../../GlobalContext/firebaseConfig";
//            FIREBASE STORAGE IMAGE WORK
import { storage } from '../../GlobalContext/firebaseConfig'
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";



export default function UpdateProductCategoryModal({ ProductCategoryID }) {

    const [AllProductCategory, setAllProductCategory] = useState([])
    const [ProductCategoryName, setProductCategoryName] = useState("")
    const [ProductCategoryImage, setProductCategoryImage] = useState("")
    const [SelectedProductCategory, setSelectedProductCategory] = useState({})


    // fetch all Product categories and match the one with our received ProductCategoryID
    useEffect(() => {
        const getAllProductCategoryFromFirestore = async () => {
            try {
                // collection reference for all categories
                const colRef = collection(firestore, "productcategory");
                getDocs(colRef).then((snapshot) => {
                    let ProductCategory = []
                    snapshot.docs.forEach((doc) => { ProductCategory.push({ ...doc.data(), id: doc.id }) })
                    const SelectedProductCategory = ProductCategory.find((p) => p.id === ProductCategoryID);
                    setProductCategoryName(SelectedProductCategory?.ProductCategoryName)
                    setProductCategoryImage(SelectedProductCategory?.ProductCategoryImage)
                    setAllProductCategory(ProductCategory)
                    return SelectedProductCategory;
                })
                    .catch((err) => { console.log(err) })
            }
            catch (error) { throw new Error("Error fetching product categories: " + error.message) }
        }
        getAllProductCategoryFromFirestore()
    }, [])

    // MODAL FUNCTIONS FOR UPDATE
    const [showUpdate, setShowUpdate] = useState(false);
    const handleCloseUpdate = () => setShowUpdate(false);
    const handleShowUpdate = () => setShowUpdate(true);

    const updateProductCategory = async (e) => {
        e.preventDefault();
        try {
            let imageUrl = ProductCategoryImage
            if (ProductCategoryImage instanceof File) {
                // If user uploads a new image
                const storageRef = ref(storage, `images/ProductCategoryImages/${ProductCategoryImage.name}`);
                const snapshot = await uploadBytes(storageRef, ProductCategoryImage);
                imageUrl = await getDownloadURL(snapshot.ref);
            }


            const payload = {
                ProductCategoryName,
                ProductCategoryImage: imageUrl
            }

            const docRef = doc(firestore, "productcategory", ProductCategoryID);
            await updateDoc(docRef, payload);

            handleCloseUpdate(); window.location.reload();
        }
        catch (error) { console.error("Error updating Product:", error.message); }
    };



    return (
        <>
            <button className='btn btn-success w-14 mx-2 ' onClick={() => { handleShowUpdate() }}><GrUpdate fontSize={23} /></button>

            {/* // MODAL FOR UPDATING Product Category */}
            <Modal show={showUpdate} centered size='lg' backdrop="static" onHide={handleCloseUpdate}>
                <Modal.Header closeButton> <Modal.Title>Update Product Category</Modal.Title> </Modal.Header>

                <Modal.Body>
                    <form onSubmit={updateProductCategory}>

                        {/* id */}
                        <div className="col">
                            <FloatingLabel controlId="ProductCategoryid" label="Product Category id" className="mb-3 text-secondary"                                >
                                <Form.Control Category="text" placeholder="Product Category id" value={ProductCategoryID} onChange={(e) => setProductCategoryID(e.target.value)} />
                            </FloatingLabel>
                        </div>

                        {/* name */}
                        <FloatingLabel label="Product Category Name" className="mb-3 ps-2 text-secondary"                                >
                            <Form.Control Category="text" value={ProductCategoryName} onChange={(e) => setProductCategoryName(e.target.value)} />
                        </FloatingLabel>

                        {/* image */}
                        <div className='me-2 mb-3 text-lg font-semibold'>Product Category Image: </div>
                        <div className="mb-3 flex ">

                            <input className="me-2" onChange={(e) => setProductCategoryImage(e.target.files[0])} type="file" id="thumbnail" />

                            {ProductCategoryImage instanceof File ? (
                                <img className="outline outline-2 object-contain cursor-pointer max-h-20" src={URL.createObjectURL(ProductCategoryImage)} alt="" />
                            ) : (
                                <img className="outline outline-2 object-contain cursor-pointer max-h-20" src={ProductCategoryImage} alt="" />
                            )}
                        </div>

                        <button Category="submit" className="btn btn-primary">Submit</button>
                    </form>
                </Modal.Body>
            </Modal></>
    )
}
