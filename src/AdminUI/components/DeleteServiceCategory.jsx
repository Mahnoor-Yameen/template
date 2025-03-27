import React from 'react'
import { MdDelete } from 'react-icons/md'

//             FIRESTORE
import { collection, getDocs, setDoc, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { firestore } from "../../GlobalContext/firebaseConfig";
//            FIREBASE STORAGE IMAGE WORK
import { storage } from '../../GlobalContext/firebaseConfig'
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";



export default function DeleteServiceCategory(ServiceCategoryID) {

  
    const deleteServiceCategory = async ({ServiceCategoryID}) => {
        console.log(ServiceCategoryID);

        const docRef = doc(firestore, "servicecategory", ServiceCategoryID);
        await deleteDoc(docRef);
        window.location.reload();
    }
  return (
    <>
     <button className='btn btn-danger w-14' onClick={() => deleteServiceCategory(ServiceCategoryID)}><MdDelete fontSize={23} /></button>
    </>
  )
}
