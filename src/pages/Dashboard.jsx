import NavDash  from "../components/navdash.jsx";
import Category from "../components/category.jsx";
import Footer from "../components/footer.jsx";
import BuyPage from "../components/buypage.jsx";
// ✅ CHANGE 1: Added these imports
import { useState, useEffect } from "react";
import axios from "axios";
import  Search from '../components/searchbox.jsx';
import { useLocation } from 'react-router-dom';



function Dashboard(){
    // ✅ CHANGE 2: Added state for items
    const [items, setItems] = useState([]);

// Get keyword from URL
    const location = useLocation();
  const keyword = new URLSearchParams(location.search).get("keyword");

    // ✅ CHANGE 3: Added useEffect to fetch all items
    useEffect(() => {
        const token = localStorage.getItem("token");
        
        if (!token) {
            console.error("No token found");
            return;
        }

        axios.get(`http://127.0.0.1:8000/api/items/?keyword=${keyword || ""}`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
        .then((response) => {
            console.log("Dashboard fetched items:", response.data);
            if (Array.isArray(response.data)) {
                setItems(response.data);
            } else {
                setItems([data]);
            }
        })
        .catch((err) => {
            console.error("Fetch error:", err);
            setItems([]);
        });
    }, [keyword]);

    return( 
    <>
<NavDash />

<div className="p-3 mb-2 bg-black text-white" style={{minHeight: "100vh"}}>
    <div className="text-center mt-3">
        <h3 className="fs-1 fw-bold text-decoration-underline">Welcome Back!</h3>
        <p className="fs-4 fst-italic font-monospace">
            The marketplace is buzzing — post your item, <br/>
            find a great deal, and keep the campus hustle going!<br/>
            Go home Smiling😊🤗
        </p>
    </div>

    <hr/>
    <Category />
    <hr/>
    <Search />
    <hr/>
    
    {/* Items Display Section */}
    <div className="container-fluid py-4">
        <div className="row g-4">
            {items.length > 0 ? (
                items.map((item) => (
                    <BuyPage 
                        key={item.id} 
                        item={item} 
                        showActionsbtn={false} 
                        showBuybtn={true} 
                    />
                ))
            ) : (
                <p className="text-center">No items available</p>
            )}
        </div>
    </div>
</div>










<Footer />

    </>)
}
export default Dashboard;