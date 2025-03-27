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




export default function AddServiceCategoryModal() {


    const [ServiceCategoryName, setServiceCategoryName] = useState("")
    const [ServiceCategoryImage, setServiceCategoryImage] = useState("")
    

   // MODAL FUNCTIONS FOR CREATE
   const [showCreate, setShowCreate] = useState(false);
   const handleCloseCreate = () => setShowCreate(false);
   const handleShowCreate = () => setShowCreate(true);

   const addServiceCategory = async (e) => {
       e.preventDefault();
       try {
           // PART A: Creation of Service image URL
           const storageRef = ref(storage, `images/ServiceCategoryImages/${ServiceCategoryImage.name}`);
           // Upload the image and wait for completion
           const snapshot = await uploadBytes(storageRef, ServiceCategoryImage);
           // Get the image URL from the uploaded image
           const url = await getDownloadURL(snapshot.ref);
           const payload = {
               ServiceCategoryName,
               ServiceCategoryImage: url,   // image URL from Firebase
           };
           // PART B: Creating a  Service (document with auto ID)
           const collectionRef = collection(firestore, "servicecategory");
           const docRef = await addDoc(collectionRef, payload)

           handleCloseCreate()
           window.location.reload()} 
       catch (error) { console.log("Error:", error); }   };
  return (
    <>


    <div className='ms-auto btn btn-primary me-3' onClick={handleShowCreate}>Add new Service Category</div>
      {/* // MODAL FOR CREATING NEW Service category */}
      <Modal show={showCreate} onHide={handleCloseCreate} centered backdrop="static">
                <Modal.Header closeButton><Modal.Title>Add Service Category</Modal.Title></Modal.Header>
                <Modal.Body>
                    {/* Yahan hum apna form laga rahy,*/}
                    <form onSubmit={addServiceCategory}>


                        {/* name  */}
                        <div className="col">
                            <FloatingLabel controlId="ServiceCategoryName" label="Service Category Name" className="mb-3 text-secondary"                                >
                                <Form.Control Category="text" placeholder="Service Category Name" value={ServiceCategoryName} onChange={(e) => setServiceCategoryName(e.target.value)} />
                            </FloatingLabel>
                        </div>


                        {/* image */}
                        <div className="mb-3 flex">
                            <label htmlFor="thumbnail" className="form-label text-sm">Service Category Image:</label>
                            <input className="form-control" onChange={(e) => setServiceCategoryImage(e.target.files[0])} type="file" id="thumbnail" />
                        </div>
                        <hr />
                        <button Category="submit" className="btn btn-primary">Submit</button>
                    </form>
                </Modal.Body>
            </Modal>
    
    </>
  )
}
