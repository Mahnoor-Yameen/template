import React from 'react'
import { MdDelete } from 'react-icons/md'
import { collection, getDocs, setDoc, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { firestore, storage } from "../../GlobalContext/firebaseConfig";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function DeleteProduct({ProductID}) {

  
      const deleteProduct = async (ProductID) => {
          console.log(ProductID);
          const docRef = doc(firestore, "product", ProductID);
          await deleteDoc(docRef);
          window.location.reload();
      }
  return (
    <>
    <button className='btn btn-danger w-14' onClick={() => deleteProduct(ProductID)}><MdDelete fontSize={23} /></button>
    </>
  )
}
