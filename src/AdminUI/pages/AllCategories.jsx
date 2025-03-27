import React,{useState, useEffect} from 'react'
import AddProductCategoryModal from './../components/AddProductCategoryModal'
import DeleteProductCategory from './../components/DeleteProductCategory';
import UpdateProductCategoryModal from '../components/UpdateProductCategoryModal';

import AddServiceCategoryModal from './../components/AddServiceCategoryModal'
import DeleteServiceCategory from './../components/DeleteServiceCategory';
import UpdateServiceCategoryModal from '../components/UpdateServiceCategoryModal';
//             FIRESTORE
import { collection, getDocs } from "firebase/firestore";
import { firestore } from "../../GlobalContext/firebaseConfig";
//            FIREBASE STORAGE IMAGE WORK





export default function AllCategories() {

    

    const [AllProductCategory, setAllProductCategory] = useState([])
    const [AllServiceCategory, setAllServiceCategory] = useState([])


  useEffect(() => {
    const getAllProductCategoryFromFirestore = async () => {
        try {
            // collection reference for all categories
            const colRef = collection(firestore, "productcategory");
            getDocs(colRef).then((snapshot) => {
                // console.log(snapshot.docs);
                let ProductCategory = []
                snapshot.docs.forEach((doc) => {
                    ProductCategory.push({ ...doc.data(), id: doc.id })
                })
                setAllProductCategory(ProductCategory)
                console.log(ProductCategory)
                return ProductCategory;
            })
                .catch((err) => { console.log(err) })
        } catch (error) { throw new Error("Error fetching product categories: " + error.message) }
    }
    getAllProductCategoryFromFirestore()

    const getAllServiceCategoryFromFirestore = async () => {
        try {
            const colRef = collection(firestore, "servicecategory");
            getDocs(colRef).then((snapshot) => {
                let ServiceCategory = []
                snapshot.docs.forEach((doc) => {
                    ServiceCategory.push({ ...doc.data(), id: doc.id })
                })
                setAllServiceCategory(ServiceCategory)
                return ServiceCategory;
            })
                .catch((err) => { console.log(err) })
        } 
        catch (error) { throw new Error("Error fetching service categories: " + error.message) }
    }
    getAllServiceCategoryFromFirestore()
}, [])
  return (
    <>

    {/* PRODUCT CATEGORY RELATED WORK */}
                               

            <div className='rounded-3xl me-4 mt-10 bg-white p-4'>
                {/* PRODUCT CATEGORY RELATED WORK */}

                <div className='flex '>
                    <span className='text-2xl font-bold'>Product Category</span>
                    <AddProductCategoryModal/>
                </div>

                {/* HEADER TWO total thing and searchbar */}

                <span className='text-xl  font-mono mt-2'>Total  {AllProductCategory.length} entries</span>
                    <div className='grid grid-cols-12'>
                        <div className='col-span-3 text-dark font-bold pb-2'>#ID</div>
                        <div className='col-span-3 text-dark font-bold pb-2'>Product Category Name</div>   {/*  ID name image  */}
                        <div className='col-span-3 text-dark font-bold pb-2'>Product Category Image</div>
                        <div className='col-span-3 text-dark font-bold pb-2'>Actions</div>
                    </div>
                    <hr />

                    {AllProductCategory?.map((value, index) =>
                        <div key={index} className='pt-2 grid grid-cols-12'>

                            <div className='col-span-3 text-sm'>{value.id}</div>
                            <div className="col-span-3">{value.ProductCategoryName}</div>
                            <img className='col-span-3 pe-3 object-contain h-16' src={value.ProductCategoryImage} alt="" />
                            <div className='col-span-3 flex'>
                            <DeleteProductCategory ProductCategoryID={value.id} />
                            <UpdateProductCategoryModal ProductCategoryID={value.id} />
                            </div>
                     </div>)}
                     </div>

    {/* SERVICE CATEGORY RELATED WORK */}
<div className='rounded-3xl me-4  bg-white p-4 mt-2'>
    <div className='flex '>
                    <span className='text-2xl font-bold'>Service Category</span>
                    <AddServiceCategoryModal/>
                </div>

                {/* HEADER TWO total thing and searchbar */}

                <span className='text-xl  font-mono mt-2'>Total  {AllServiceCategory.length} entries</span>
                    <div className='grid grid-cols-12'>
                        <div className='col-span-3 text-dark font-bold pb-2'>#ID</div>
                        <div className='col-span-3 text-dark font-bold pb-2'>Service Category Name</div>   {/*  ID name image  */}
                        <div className='col-span-3 text-dark font-bold pb-2'>Service Category Image</div>
                        <div className='col-span-3 text-dark font-bold pb-2'>Actions</div>
                    </div>
                    <hr />

                    {AllServiceCategory?.map((value, index) =>
                        <div key={index} className='pt-2 grid grid-cols-12'>

                            <div className='col-span-3 text-sm'>{value.id}</div>
                            <div className="col-span-3">{value.ServiceCategoryName}</div>
                            <img className='col-span-3 pe-3 object-contain h-16' src={value.ServiceCategoryImage} alt="" />
                            <div className='col-span-3 flex'>
                            <DeleteServiceCategory ServiceCategoryID={value.id} />
                            <UpdateServiceCategoryModal ServiceCategoryID={value.id} />
                            </div>
                     </div>)}



    
            </div>
    
    </>
  )
}
