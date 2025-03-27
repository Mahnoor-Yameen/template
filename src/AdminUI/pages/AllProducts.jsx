import React, { useState, useEffect } from "react";
import Modal from "react-bootstrap/Modal";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { Link } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";

// FIRESTORE
import { collection, getDocs } from "firebase/firestore";
import { firestore } from "../../GlobalContext/firebaseConfig";

import AddProductModal from "../components/AddProductModal";
import UpdateProductModal from "../components/UpdateProductModal";
import DeleteProduct from "../components/DeleteProduct";

export default function AllProducts() {
    const [Product, setProduct] = useState([]);
    const [AllProductCategory, setAllProductCategory] = useState([]);
    const [FilterWord, setFilterWord] = useState("");

    // Fetch all products and categories
    useEffect(() => {
        const getProductFromFirestore = async () => {
            try {
                const colRef = collection(firestore, "product");
                getDocs(colRef)
                    .then((snapshot) => {
                        let Product = snapshot.docs.map((doc) => ({
                            ...doc.data(),
                            id: doc.id,
                        }));
                        setProduct(Product);
                    })
                    .catch((err) => console.log(err));
            } catch (error) {
                console.error("Error fetching products:", error.message);
            }
        };
        getProductFromFirestore();

        const getAllProductCategoryFromFirestore = async () => {
            try {
                const colRef = collection(firestore, "productcategory");
                getDocs(colRef)
                    .then((snapshot) => {
                        let ProductCategory = snapshot.docs.map((doc) => ({
                            ...doc.data(),
                            id: doc.id,
                        }));
                        setAllProductCategory(ProductCategory);
                    })
                    .catch((err) => console.log(err));
            } catch (error) {
                console.error("Error fetching product categories:", error.message);
            }
        };
        getAllProductCategoryFromFirestore();
    }, []);

    // Filtered and remaining products logic
    const filteredProducts = FilterWord
        ? Product.filter((p) => p.ProductCategoryName === FilterWord)
        : Product;
    const remainingProducts = Product.filter((p) => p.ProductCategoryName !== FilterWord);

    return (
        <>
            <div className="rounded-3xl me-4 mt-10 bg-white p-4">
                {/* HEADER ONE */}
                <div className="flex items-center justify-between">
                    <span className="text-2xl mt-2 font-bold">All Products:</span>
                    <div>
                        <Dropdown>
                            <Dropdown.Toggle variant="" id="dropdown-basic" className="ms-48 mt-2" style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
                                {FilterWord || "Filter"}
                            </Dropdown.Toggle>
                            <Dropdown.Menu style={{ backgroundColor: "#ffeaa9" }}>
                                <Dropdown.Item onClick={() => setFilterWord("")}> Show All </Dropdown.Item>
                                {AllProductCategory?.map((value, index) => (
                                    <Dropdown.Item key={index} onClick={() => setFilterWord(value.ProductCategoryName)}>
                                        {value.ProductCategoryName}
                                    </Dropdown.Item>
                                ))}
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                    <AddProductModal />
                </div>

                {/* HEADER TWO */}
                <span className="text-xl font-mono mt-2">Total {Product.length} entries:</span><hr />

                {/* ALL WORK OF ADS SHOWING STARTED HERE FOR SELECTED CATEGORY*/}
                <div className="row">
                    <div className="col-3 font-bold">ID</div>
                    <div className="col-2 font-bold">Name</div>
                    <div className="col-2 font-bold">Category | Price</div>
                    <div className="col-3 font-bold text-center">Thumbnail</div>
                    <div className="col-2 text-center font-bold">Actions</div>
                </div>
                <div className="mt-4">
                    {/* Selected Category Products */}
                    {FilterWord && (
                        <>
                            <span className="text-lg font-bold mb-2 parcha_rang p-2 rounded-md">Showing: {FilterWord}</span>
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((value, index) => (
                                    <div key={index} className="pt-2 row">
                                        <div className="col-3 text-sm flex"> <span className="font-bold">{index+1} </span>. {value.id}</div>
                                        <div className="col-2">{value.ProductName}</div>
                                        <div className="col-2"><span className="text-xs">{value.ProductCategoryName}</span> | {value.ProductPrice}</div>
                                        <img className="col-3 object-contain h-14" src={value.ProductThumbnail} alt="thumbnail" />
                                        <div className="col-2 flex"> <DeleteProduct ProductID={value.id} /> <UpdateProductModal ID={value.id} />
                                            <Link className="rounded-md mb-1 p-2 bg-green-400 no-underline text-black hover:bg-slate-500" to={`/all_products/${value.id}`}> More Details </Link>
                                        </div>
                                    </div>
                                ))
                            ) : ( <p>No products found in this category.</p>)
                            }</>
                    )}

                    {/* Other Products */}
                    {FilterWord && remainingProducts.length > 0 && (
                        <>
                            <h2 className="text-lg font-bold mt-4">Other Products</h2>
                            {remainingProducts.map((value, index) => (
                                <div key={index} className="pt-2 row">
                                    <div className="col-3 text-sm flex"> <span className="font-bold">{index+1} </span>. {value.id}</div>
                                    <div className="col-2">{value.ProductName}</div>
                                    <div className="col-2"><span className="text-xs">{value.ProductCategoryName}</span> | {value.ProductPrice} </div>
                                    <img className="col-3 object-contain h-14" src={value.ProductThumbnail} alt="thumbnail" />
                                    <div className="col-2 flex">
                                        <DeleteProduct ProductID={value.id} />
                                        <UpdateProductModal ID={value.id} />
                                        <Link to={`/all_products/${value.id}`} className="rounded-md mb-1 p-2 bg-green-400 no-underline text-black hover:bg-slate-500"> More Details </Link>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}

                    {/* Show all products if no filter is applied */}
                    {!FilterWord &&
                        Product.map((value, index) => (
                            <div key={index} className="pt-2 row">
                                <div className="col-3 text-sm flex"> <span className="font-bold">{index+1} </span>. {value.id}</div>
                                <div className="col-2">{value.ProductName}</div>
                                <div className="col-2"><span className="text-xs">{value.ProductCategoryName}</span> | {value.ProductPrice}</div>
                                <img className="col-3 object-contain h-14" src={value.ProductThumbnail} alt="thumbnail" />
                                <div className="col-2 flex">
                                    <DeleteProduct ProductID={value.id} />
                                    <UpdateProductModal ID={value.id} />
                                    <Link to={`/all_products/${value.id}`} className="rounded-md mb-1 p-2 bg-green-400 no-underline text-black hover:bg-slate-500">More Details</Link>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </>
    );
}
