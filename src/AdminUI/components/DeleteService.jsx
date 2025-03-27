import React from 'react'
import { MdDelete } from 'react-icons/md'
import { collection, getDocs, setDoc, addDoc, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { firestore, storage } from "../../GlobalContext/firebaseConfig";

export default function DeleteProduct({ ServiceID }) {

  const deleteService = async (ServiceID) => {
    console.log(ServiceID);
    const docRef = doc(firestore, "service", ServiceID);
    await deleteDoc(docRef);
    window.location.reload();
  }
  return (
    <>
      <button className='btn btn-danger w-14' onClick={() => deleteService(ServiceID)}><MdDelete fontSize={23} /></button>
    </>
  )
}
