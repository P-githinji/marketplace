import React from "react";
import { useNavigate } from "react-router-dom";
import Rating from "./rating.jsx";
import { useState } from "react";



function BuyPage({ item, showActionsbtn, showBuybtn,onDelete }){ // ✅ Changed: Accept item as prop
const navigate =useNavigate();
const [rating, setRating] = useState(0);
    // ✅ Added: If no item passed, don't render anything
    if (!item) return null;

    return(
        <div className="col-md-4 mb-3">
          <div className="card h-100">
            {item.image && (
              <img
               src={item.image}
               className="card-img-top mt-2 p-2"
               alt={item.name}
               style={{ height: "200px", objectFit: "contain" }} 
              />
            )}
            <div className="card-body">
              <hr />
              <h5 className="card-title text-center text-dark text-uppercase">
                Name: <br />{item.name}
              </h5>
              <hr />
              <p className="card-text text-center text-dark text-uppercase">
                <b>Description:</b> <br />{item.description}
              </p>
              <hr />
              <p className="card-text text-center text-dark">
                <b>Price:<br /> Ksh</b> {item.price}
              </p>
              <hr />
              {showBuybtn && (<div>
<button className="btn btn-primary text-uppercase">Buy Now</button>
              </div>)}
              

{showActionsbtn && (
  <div>
<button type="button" className="btn btn-outline-danger me-5"  onClick={() => onDelete(item.id)} ><b>Delete</b></button>
<button type="button" className="btn btn-outline-info" onClick={() => navigate(`/editpage/${item.id}`)}><b>Edit</b></button>

  </div>
)}
<hr></hr>
<div>
      <h3>Rate this product:</h3>
      <Rating value={rating} onChange={setRating} text={`${rating} out of 5`} />
    </div>

            </div>
          </div>
        </div>
    );
}

export default BuyPage;