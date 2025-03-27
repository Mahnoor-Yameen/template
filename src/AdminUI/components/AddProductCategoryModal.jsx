import React,{useState, useEffect} from 'react'
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
//             FIRESTORE
import { collection, getDocs, setDoc, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { firestore } from "../../GlobalContext/firebaseConfig";
//            FIREBASE STORAGE IMAGE WORK
import { storage } from '../../GlobalContext/firebaseConfig'
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import DeleteProductCategory from './DeleteProductCategory';




export default function AddProductCategoryModal() {


    const [ProductCategoryName, setProductCategoryName] = useState("")
    const [ProductCategoryImage, setProductCategoryImage] = useState("")
    

   // MODAL FUNCTIONS FOR CREATE
   const [showCreate, setShowCreate] = useState(false);
   const handleCloseCreate = () => setShowCreate(false);
   const handleShowCreate = () => setShowCreate(true);

   const addProductCategory = async (e) => {
       e.preventDefault();
       try {
           // PART A: Creation of Product image URL
           const storageRef = ref(storage, `images/ProductCategoryImages/${ProductCategoryImage.name}`);
           // Upload the image and wait for completion
           const snapshot = await uploadBytes(storageRef, ProductCategoryImage);
           // Get the image URL from the uploaded image
           const url = await getDownloadURL(snapshot.ref);
           const payload = {
               ProductCategoryName,
               ProductCategoryImage: url,   // image URL from Firebase
           };
           // PART B: Creating a  Product (document with auto ID)
           const collectionRef = collection(firestore, "productcategory");
           const docRef = await addDoc(collectionRef, payload)

           handleCloseCreate()
           window.location.reload()} 
       catch (error) { console.log("Error:", error); }   };
  return (
    <>


    <div className='ms-auto btn btn-primary me-3' onClick={handleShowCreate}>Add new Product Category</div>
      {/* // MODAL FOR CREATING NEW Product category */}
      <Modal show={showCreate} onHide={handleCloseCreate} centered backdrop="static">
                <Modal.Header closeButton><Modal.Title>Add Product Category</Modal.Title></Modal.Header>
                <Modal.Body>
                    {/* Yahan hum apna form laga rahy,*/}
                    <form onSubmit={addProductCategory}>


                        {/* name  */}
                        <div className="col">
                            <FloatingLabel controlId="ProductCategoryName" label="Product Category Name" className="mb-3 text-secondary"                                >
                                <Form.Control Category="text" placeholder="Product Category Name" value={ProductCategoryName} onChange={(e) => setProductCategoryName(e.target.value)} />
                            </FloatingLabel>
                        </div>


                        {/* image */}
                        <div className="mb-3 flex">
                            <label htmlFor="thumbnail" className="form-label text-sm">Product Category Image:</label>
                            <input className="form-control" onChange={(e) => setProductCategoryImage(e.target.files[0])} type="file" id="thumbnail" />
                        </div>
                        <hr />
                        <button Category="submit" className="btn btn-primary">Submit</button>
                    </form>
                </Modal.Body>
            </Modal>
    
    </>
  )
}
