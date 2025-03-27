import React from 'react'

export default function DCategoryProducts({ProductCategoryNameFromNavbar}) {



    const [AllProduct, setProduct] = useState([]);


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
    }, []);


  return (
    <><div style={{backgroundColor:"#ffeb8e"}}>
 <div className="container py-5">
        <h1 className='text-center'></h1>
      </div>


      <div className='container'>
        <div className="row">
          {HairEssentials.map((val, key) =>
            <div className='col-lg-3 col-md-4 col-sm-6 my-2' key={key}>
              <Link to={`/products/${val.title}`} className='text-decoration-none'>
              <Card >
                <Card.Img variant="top" style={{height:'40vh'}} src={val.thumbnail} />
                <Card.Body>
                  <Card.Title>{val.title}</Card.Title>
                  <Card.Text>
                  <span>-</span>
                    <span>&#163;</span>
                    <span>{val.sign}</span>
                  </Card.Text>
                  <Button variant="btn border-dark" >Tap Here</Button>
                </Card.Body>
              </Card>
              </Link>
            </div>
          )}
        </div>


      </div>
</div>
</>
  )
}
