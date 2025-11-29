import  { useState,useContext } from "react"
import { ItemContext } from "../context";
import  { useNavigate } from  "react-router-dom"
import bgImage from "../assets/net.jpg"
import axios from "axios";
import { Link } from "react-router-dom";


function Sell(){

const { addItem } = useContext(ItemContext);

const [name, setName] = useState("");
const [category, setCategory] = useState("");
const [price, setPrice] = useState("");
const [description, setDescription] = useState("");
const [condition, setCondition] = useState(""); // "New" or "Old"
const [image, setImage] = useState(null);

    
    
   const navigate= useNavigate()  ;

const handleBackClick = () => {
    navigate('/dashboard')
}



    
    const handleAdd = () => {
  if (!name || !category || !price || !description || !condition || !image) {
    alert("Please fill all fields");
    return;
  }

  const formData = new FormData()
  formData.append('name', name)
  formData.append('category', category)
  formData.append('price', parseFloat(price))
  formData.append('description', description)
  formData.append('condition', condition)
  formData.append('image', image)
  
const token = localStorage.getItem("token"); // ✅ get JWT token

  if (!token) {
    alert("You must be logged in to add an item");
    return;
  }

axios.post("http://127.0.0.1:8000/api/items/", formData, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "multipart/form-data"
    }
  })
  .then((response) => {
    addItem(response.data)
    alert("added succesfully")
    // Reset form
    setName("");
    setCategory("");
    setPrice("");
    setDescription("");
    setCondition("");
    setImage(null);
    
    navigate("/buy")
  })
  .catch((err) => {
    console.error("Upload error:", err);
    if (err.response) {
      alert(`Error: ${err.response.status} - ${err.response.data}`);
    }
  });

};


    return (<>

<div>
            <nav className="navbar bg-dark border-bottom border-body w-100"  data-bs-theme="dark">
                <div className="container-fluid">
                <h3 className="fs-1 text-body-secondary">Campo market</h3>
               

                <ul className="nav nav-pills justify-content-end ">
                    
                    <li className="nav-item">
                        <Link className="nav-link active me-3" to="/dashboard">Dashboard</Link>
                        </li>
                        <li className="nav-item">
                        <Link className="nav-link active me-3" to="/sellersitems">My items</Link>
                        </li>
                        </ul>
                        </div>
                        </nav>

</div>

<div className="text-bg-dark p-3 bg-opacity-85 text-center">
<h2 className="text-light mb-3 text-uppercase fs-2 fst-italic">Turn Your Unused Items Into Cash Instantly</h2>
  <p className="text-light mb-4 font-monospace fs-5">
    Sell your products safely and connect with real buyers near you. <br />
    Start selling your gadgets, furniture, and more — today!
  </p>
</div>



    <div className="d-flex justify-content-center align-items-center text-white  "
    
    style={{
        minHeight: "100vh",
        width: "100vw",
     backgroundImage: `url(${bgImage})`, 
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",      // ✅ removes repetition
        backgroundAttachment: "fixed",}}
    
    
    >


    <form className="p-4 rounded shadow-lg bg-dark bg-opacity-75 mt-4 mb-4" style={{width:"350px"}}>
     <div className="mb-2 mt-1">
        <label className="form-label " htmlFor="nameInput">Item name:</label>
        <input className="form-control" type="text"  value={name} onChange={(e) => setName(e.target.value)}/>
     </div>

     <div className="mb-2 mt-1">
        <label className="form-label" >Select a category:</label>
        <select
        
        id="category-select"
        name="category"
         defaultValue={category}
        onChange={(e) => setCategory(e.target.value)}
        className="form-select"
        >
            <option value="">Choose a category:</option>
            <option value="electronics">Electronics</option>
            <option value="furniture">Furniture</option>
            <option value="services">Services</option>
        </select>
      </div>


<div className="mb-3">
  <label htmlFor="priceInput" className="form-label">Price</label>
  
<div className="input-group mb-3">
  <span className="input-group-text">Ksh</span>
  <input type="text" className="form-control" aria-label="Amount (to the nearest dollar)"  value={price} onChange={(e) => setPrice(e.target.value)}/>
  <span className="input-group-text">.00</span>
    </div>

  </div>
      

<div className="mb-3">
  <label htmlFor="descriptionInput" className="form-label">Description: </label>
  <div className="form-floating">
  <textarea className="form-control" placeholder="Describe your item in detail" id="floatingTextarea2" style={{height: "100px"}} value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
  <label htmlFor="floatingTextarea2">Describe your item in details</label>
</div>
  </div>
      

    <div className="mb-2 mt-1">
       <label className="form-label">Condition:</label>
           <div className="form-check">
  <input className="form-check-input" type="radio" name="radioDefault" id="radioDefault1"  value="New" onChange={(e) => setCondition(e.target.value)} />
  <label className="form-check-label" htmlFor="radioDefault1">
    New
  </label>
</div>

<div className="form-check">
  <input className="form-check-input" type="radio" name="radioDefault" id="radioDefault2" value="Old"  onChange={(e) => setCondition(e.target.value)}/>
  <label className="form-check-label" htmlFor="radioDefault2">
    Old
  </label>
</div>

     </div>

     <div className="mb-2 mt-1">
       <label htmlFor="formFile" className="form-label">Upload an Image:</label>
       <input className="form-control" accept="image/*" type="file" id="formFile" onChange={(e) => setImage(e.target.files[0])}/>
      </div>


<div className="d-flex justify-content-center">
     <button type="button" className="btn btn-outline-danger me-5 mt-3" onClick={handleBackClick}><b>BACK</b></button>
     <button type="button" className="btn btn-outline-info mt-3" onClick={handleAdd}><b>ADD</b></button>
     </div>
       

    </form>
    </div>
    </>)
}

export default  Sell;