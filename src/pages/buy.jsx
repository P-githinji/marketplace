import BuyPage from "../components/buypage";
import { useState, useEffect } from  'react'
import bgImage from '../assets/buy.jpg';
import axios from "axios";
import { Link } from "react-router-dom";

function Buying(){

const [items, setItems]= useState([]);

useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://127.0.0.1:8000/api/items/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      console.log("BACKEND RESPONSE:", res.data);  // 🔥 See what Django returns
      setItems(res.data);
    })
    .catch((err) => {
      console.error("AXIOS ERROR:", err);
    });
  }, []);

    return(<>
    <div className=" text-white  "
          style={{
            minHeight: "100vh",
            width: "100vw",
            backgroundImage: `url(${bgImage})`, 
            backgroundSize: "cover",
            backgroundPosition: "center",
           

          }}>


<div>
            <nav className="navbar bg-dark border-bottom border-body w-100"  data-bs-theme="dark">
                <div className="container-fluid">
                <h3 className="fs-1 text-body-secondary">Campo market</h3>
               

                <ul className="nav nav-pills justify-content-end ">
                    
                    <li className="nav-item">
                        <Link className="nav-link active me-3" to="/dashboard">Dashboard</Link>
                        </li>
                        </ul>
                        </div>
                        </nav>

</div>


    
    <div>
        <h1>Buy your item here:</h1>


          <div className="row g-4">
          {items.length > 0 ? (
            items.map((item) => (
              <BuyPage key={item.id} item={item} showActionsbtn={false} showBuybtn={true}/>
            ))
          ) : (
            <p>No items available.</p>
          )}
        </div>
<div>


  
</div>
        

    </div>
    </div>
    </>)
}
export default Buying;




 