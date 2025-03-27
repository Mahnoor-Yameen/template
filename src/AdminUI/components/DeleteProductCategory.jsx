import React from 'react'
import { MdDelete } from 'react-icons/md'

//             FIRESTORE
import { collection, getDocs, setDoc, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { firestore } from "../../GlobalContext/firebaseConfig";
//            FIREBASE STORAGE IMAGE WORK
import { storage } from '../../GlobalContext/firebaseConfig'
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";



export default function DeleteProductCategory(ProductCategoryID) {

  
    const deleteProductCategory = async ({ProductCategoryID}) => {
        console.log(ProductCategoryID);

        const docRef = doc(firestore, "productcategory", ProductCategoryID);
        await deleteDoc(docRef);
        window.location.reload();
    }
  return (
    <>
     <button className='btn btn-danger w-14' onClick={() => deleteProductCategory(ProductCategoryID)}><MdDelete fontSize={23} /></button>
    </>
  )
}
