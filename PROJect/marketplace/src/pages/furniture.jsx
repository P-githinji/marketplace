
import BuyPage from "../components/buypage.jsx";
import { useState,useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Furniture(){
    const [items,setItems]=useState([]);
    const token = localStorage.getItem("token"); // get JWT token

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/api/items/?category=furniture", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
        .then((response) => {
            if (Array.isArray(response.data)) {
                setItems(response.data);
            } else {
                setItems([]);
            }
        })
        .catch((err) => {
            if (err.response && err.response.status === 401) {
                console.error("Unauthorized. Please log in.");
            } else {
                console.error("Fetch error:", err);
            }
            setItems([]); // fallback
        });
    }, [token]);

    return(<>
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

        <h3 className="text-center fs-2 fw-bold ">Welcome to the  Hub!</h3>
        <p className="text-center fs-4 font-monospace">Buy all furniture with students you can trust.</p>
        <div className="container-fluid py-4">
            <div className="row g-4">
                {items.length > 0 ? (
                    items.map((item) => <BuyPage key={item.id} item={item} showActionsbtn={false} showBuybtn={true} />)
                ) : (
                    <p>No furniture</p>
                )}
                
            </div>
        </div>
    </>);
}

export default Furniture;