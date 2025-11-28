import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Edit() {
  const { id } = useParams(); // Get item ID from URL
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: null
  });
  
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch item details when component loads
  useEffect(() => {
    fetchItemDetails();
  }, [id]);

  const fetchItemDetails = async () => {
    const token = localStorage.getItem("token");
    
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/items/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      setFormData({
        name: response.data.name,
        description: response.data.description,
        price: response.data.price,
        image: null
      });
      
      if (response.data.image) {
        setImagePreview(response.data.image);
      }
      
      setLoading(false);
    } catch (err) {
      console.error("Error fetching item:", err);
      setError("Failed to load item details");
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        image: file
      });
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    
    // Create FormData for file upload
    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    
    // Only append image if a new one was selected
    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      await axios.patch(`http://127.0.0.1:8000/api/items/${id}/`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      
      alert("Item updated successfully!");
      navigate("/sellersitems"); // Redirect back to seller items page
      
    } catch (err) {
      console.error("Error updating item:", err);
      setError("Failed to update item. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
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

<div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h2 className="text-center">Edit Item</h2>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Item Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    id="description"
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="price" className="form-label">Price (Ksh)</label>
                  <input
                    type="number"
                    className="form-control"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    step="0.01"
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="image" className="form-label">Item Image</label>
                  <input
                    type="file"
                    className="form-control"
                    id="image"
                    name="image"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  <small className="form-text text-muted">
                    Leave empty to keep current image
                  </small>
                </div>

                {imagePreview && (
                  <div className="mb-3">
                    <label className="form-label">Current Image Preview</label>
                    <div>
                      <img
                        src={imagePreview}
                        alt="Preview"
                        style={{ maxWidth: "300px", height: "auto" }}
                        className="img-thumbnail"
                      />
                    </div>
                  </div>
                )}

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary">
                    Update Item
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate("/sellersitems")}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
    
    
  );
}

export default Edit;