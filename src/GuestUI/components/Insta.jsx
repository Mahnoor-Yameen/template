import React from 'react';
import { Link } from 'react-router-dom';
import img1 from "./../../IMAGES/insta/img1.jpg"
import img2 from "./../../IMAGES/insta/img2.jpg"
import img3 from "./../../IMAGES/insta/img3.jpg"
import img4 from "./../../IMAGES/insta/img4.jpg"

import img5 from "./../../IMAGES/insta/img5.jpg"
import img6 from "./../../IMAGES/insta/img6.jpg"
import img7 from "./../../IMAGES/insta/img7.jpg"
import img8 from "./../../IMAGES/insta/img8.jpg"

import img9 from "./../../IMAGES/insta/w1.jpg"
import img10 from "./../../IMAGES/insta/w2.jpg"
import img11 from "./../../IMAGES/insta/w3.jpg"
import img12 from "./../../IMAGES/insta/w4.jpg"

import './../../CSS/upernechy.css'



const Insta = () => {

  // --------------------------------------A
  const A = [
      {
          name:"Hair Strand 1",
          image:img1
      },
      {
          name:"Hair Strand 2",
          image:img2
      }, {
          name:"Hair Strand 3",
          image:img3
      }
      ,
       {
          name:"Hair Strand 4",
          image:img4
      }
  ]
  // -----------------------------------B
  const B = [
    {
        name:"",
        image:img5
    },
    {
        name:"",
        image:img6
    }, {
        name:"",
        image:img7
    }
    ,
     {
        name:"",
        image:img8
    }
]

 // -----------------------------------C
 const C = [
  {
      name:"Modern",
      image:img9
  },
  {
      name:"Collection",
      image:img10
  }, {
      name:"Straight",
      image:img11
  }
  ,
   {
      name:"Curly",
      image:img12
  }
]




      return (
<>

{/* --------------------------------------------------A */}
<div>
  <hr />
  <h1 className='text-center my-5 text-dark font-mono'>Hair Strands</h1>
  

<div className="flex container animal_section "  >
                 {A.map((value,index)=>
                    <div className="container bg-cover animal_container" key={index}>  
                        <Link className='text-decoration-none' to={`/hairunit`}>
                        <div className= {`box flex ${index % 2 === 0 ? 'b1' : 'b2'}`}>
                              <div className="img-box rounded-3xl overflow-hidden"><img src={value.image} alt="" className='img-fluid rounded-3xl min-w-64 max-w-64 min-h-64 max-h-64' /></div>
                                   <div className='mt-4 text-black font-bold text-lg'>{value.name}</div>
                                <span className='text-black'>Buy Now</span> 
                        </div>
                        </Link>
                    </div>)}
                </div>
</div>


{/*---------------------------------------------------- styling  B */}
<div>
  <hr />
  <h1 className='text-center my-5 text-dark font-mono'>Our Hair Styling</h1>
  

<div className="flex container animal_section layout_padding"  >
                 {B.map((value,index)=>
                    <div className="container bg-cover animal_container" key={index}>  
                        <Link className='text-decoration-none' to={`/hairunit`}>
                        <div className= {`box flex ${index % 2 === 0 ? 'b1' : 'b2'}`}>
                              <div className="img-box rounded-3xl overflow-hidden"><img src={value.image} alt="" className='img-fluid rounded-3xl min-w-64 max-w-64 min-h-64 max-h-64' /></div>
                                   <div className='mt-4 text-black font-bold text-lg'>{value.name}</div>
                                <span className='text-black'>Buy Now</span> 
                        </div>
                        </Link>
                    </div>)}
                </div>
</div>


{/*----------------------------------------------- wigs  C */}
<div>
  <hr />
  <h1 className='text-center my-5 text-dark font-mono'>Our Wigs</h1>
  

<div className="flex container animal_section layout_padding"  >
                 {C.map((value,index)=>
                    <div className="container bg-cover animal_container" key={index}>  
                        <Link className='text-decoration-none' to={`/hairunit`}>
                        <div className= {`box flex ${index % 2 === 0 ? 'b1' : 'b2'}`}>
                              <div className="img-box rounded-3xl overflow-hidden"><img src={value.image} alt="" className='img-fluid rounded-3xl min-w-64 max-w-64 min-h-64 max-h-64' /></div>
                                   <div className='mt-4 text-black font-bold text-lg'>{value.name}</div>
                                <span className='text-black'>Buy Now</span> 
                        </div>
                        </Link>
                    </div>)}
                </div>
</div>


</>
      );
    };
    

export default Insta;
