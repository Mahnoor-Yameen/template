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



export default function UpdateServiceCategoryModal({ ServiceCategoryID }) {

    const [AllServiceCategory, setAllServiceCategory] = useState([])
    const [ServiceCategoryName, setServiceCategoryName] = useState("")
    const [ServiceCategoryImage, setServiceCategoryImage] = useState("")
    const [SelectedServiceCategory, setSelectedServiceCategory] = useState({})


    // fetch all Service categories and match the one with our received ServiceCategoryID
    useEffect(() => {
        const getAllServiceCategoryFromFirestore = async () => {
            try {
                // collection reference for all categories
                const colRef = collection(firestore, "servicecategory");
                getDocs(colRef).then((snapshot) => {
                    let ServiceCategory = []
                    snapshot.docs.forEach((doc) => { ServiceCategory.push({ ...doc.data(), id: doc.id }) })
                    const SelectedServiceCategory = ServiceCategory.find((p) => p.id === ServiceCategoryID);
                    setServiceCategoryName(SelectedServiceCategory?.ServiceCategoryName)
                    setServiceCategoryImage(SelectedServiceCategory?.ServiceCategoryImage)
                    setAllServiceCategory(ServiceCategory)
                    return SelectedServiceCategory;
                })
                    .catch((err) => { console.log(err) })
            }
            catch (error) { throw new Error("Error fetching Service categories: " + error.message) }
        }
        getAllServiceCategoryFromFirestore()
    }, [])

    // MODAL FUNCTIONS FOR UPDATE
    const [showUpdate, setShowUpdate] = useState(false);
    const handleCloseUpdate = () => setShowUpdate(false);
    const handleShowUpdate = () => setShowUpdate(true);

    const updateServiceCategory = async (e) => {
        e.preventDefault();
        try {
            let imageUrl = ServiceCategoryImage
            if (ServiceCategoryImage instanceof File) {
                // If user uploads a new image
                const storageRef = ref(storage, `images/ServiceCategoryImages/${ServiceCategoryImage.name}`);
                const snapshot = await uploadBytes(storageRef, ServiceCategoryImage);
                imageUrl = await getDownloadURL(snapshot.ref);
            }


            const payload = {
                ServiceCategoryName,
                ServiceCategoryImage: imageUrl
            }

            const docRef = doc(firestore, "servicecategory", ServiceCategoryID);
            await updateDoc(docRef, payload);

            handleCloseUpdate(); window.location.reload();
        }
        catch (error) { console.error("Error updating Service:", error.message); }
    };



    return (
        <>
            <button className='btn btn-success w-14 mx-2 ' onClick={() => { handleShowUpdate() }}><GrUpdate fontSize={23} /></button>

            {/* // MODAL FOR UPDATING Service Category */}
            <Modal show={showUpdate} centered size='lg' backdrop="static" onHide={handleCloseUpdate}>
                <Modal.Header closeButton> <Modal.Title>Update Service Category</Modal.Title> </Modal.Header>

                <Modal.Body>
                    <form onSubmit={updateServiceCategory}>

                        {/* id */}
                        <div className="col">
                            <FloatingLabel controlId="ServiceCategoryid" label="Service Category id" className="mb-3 text-secondary"                                >
                                <Form.Control Category="text" placeholder="Service Category id" value={ServiceCategoryID} onChange={(e) => setServiceCategoryID(e.target.value)} />
                            </FloatingLabel>
                        </div>

                        {/* name */}
                        <FloatingLabel label="Service Category Name" className="mb-3 ps-2 text-secondary"                                >
                            <Form.Control Category="text" value={ServiceCategoryName} onChange={(e) => setServiceCategoryName(e.target.value)} />
                        </FloatingLabel>

                        {/* image */}
                        <div className='me-2 mb-3 text-lg font-semibold'>Service Category Image: </div>
                        <div className="mb-3 flex ">

                            <input className="me-2" onChange={(e) => setServiceCategoryImage(e.target.files[0])} type="file" id="thumbnail" />

                            {ServiceCategoryImage instanceof File ? (
                                <img className="outline outline-2 object-contain cursor-pointer max-h-20" src={URL.createObjectURL(ServiceCategoryImage)} alt="" />
                            ) : (
                                <img className="outline outline-2 object-contain cursor-pointer max-h-20" src={ServiceCategoryImage} alt="" />
                            )}
                        </div>

                        <button Category="submit" className="btn btn-primary">Submit</button>
                    </form>
                </Modal.Body>
            </Modal></>
    )
}
