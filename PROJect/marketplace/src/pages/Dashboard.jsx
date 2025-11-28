import NavDash  from "../components/navdash.jsx";
import Category from "../components/category.jsx";
import Footer from "../components/footer.jsx";
import BuyPage from "../components/buypage.jsx";
// ✅ CHANGE 1: Added these imports
import { useState, useEffect } from "react";
import axios from "axios";




function Dashboard(){
    // ✅ CHANGE 2: Added state for items
    const [items, setItems] = useState([]);

    // ✅ CHANGE 3: Added useEffect to fetch all items
    useEffect(() => {
        const token = localStorage.getItem("token");
        
        if (!token) {
            console.error("No token found");
            return;
        }

        axios.get("http://127.0.0.1:8000/api/items/", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
        .then((response) => {
            console.log("Dashboard fetched items:", response.data);
            if (Array.isArray(response.data)) {
                setItems(response.data);
            } else {
                setItems([]);
            }
        })
        .catch((err) => {
            console.error("Fetch error:", err);
            setItems([]);
        });
    }, []);

    return( 
    <>
<NavDash />

<div className="p-3 mb-2 bg-black text-white"

style={{minHeight:"100vh"}}>

<div className="text-center mt-3">
    <h3 className="fs-1 fw-bold text-decoration-underline">Welcome Back! </h3>
    <p className="fs-4 fst-italic font-monospace">The marketplace is buzzing — post your item, <br/>
    find a great deal, and keep the campus hustle going!<br/>
    Go home Smilling😊🤗.
    </p>
</div>

<hr/>
<Category />
<hr/>

{/* ✅ CHANGE 4: Replaced single BuyPage with mapped items */}
<div className="container-fluid py-4">
    <div className="row g-4">
        {items.length > 0 ? (
            items.map((item) => <BuyPage key={item.id} item={item} showActionsbtn={false} showBuybtn={true} />)
        ) : (
            <p className="text-center">No items available</p>
        )}
    </div>
</div>

</div>
 

   



<hr/>







<Footer />

    </>)
}
export default Dashboard;