import BuyPage from "../components/buypage";    
import { useState, useEffect } from  'react'
import axios from "axios";

function Selleritems(){
const [items,setItems]=useState([])

useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://127.0.0.1:8000/api/items/my-items/", {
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

  //handleDelete from state and database

  const handleDelete = async (itemId) => {
    const token = localStorage.getItem("token");
    
    try {
      // 1. Delete from Django database
      await axios.delete(`http://127.0.0.1:8000/api/items/${itemId}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      // 2. Remove from state (updates UI)
      setItems(items.filter(item => item.id !== itemId));
      alert("Item deleted successfully!");
      
    } catch (error) {
      console.error("Error deleting item:", error);
      alert("Failed to delete item. Please try again.");
    }
  }

return (
    <>

    <div>
            <nav className="navbar bg-dark border-bottom border-body w-100"  data-bs-theme="dark">
                <div className="container-fluid">
                <h3 className="fs-1 text-body-secondary">Campo market</h3>
               

                <ul className="nav nav-pills justify-content-end ">
                    
                    <li className="nav-item">
                        <a className="nav-link active  me-3 " aria-current="page" href="/dashboard">Dashboard</a>
                        </li>
                        </ul>
                        </div>
                        </nav>

</div>

    <h1>Your list Products for sell:</h1>

    <div className="row g-4">
          {items.length > 0 ? (
            items.map((item) => (
              <BuyPage key={item.id} item={item} showActionsbtn={true} showBuybtn={false} onDelete={handleDelete}/>
            ))
          ) : (
            <p>You dont have any items for sells, please add one.</p>
          )}
        </div>
    
    </>
)
}

export default Selleritems;
