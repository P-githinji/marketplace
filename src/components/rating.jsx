import React, { useState } from 'react';
import axios from 'axios';

function Rating({ value = 0, text, color = '#f8e825', onChange }) {
  const [hover, setHover] = useState(0);
  const [rating, setRating] = useState(value);

  const handleClick = async (star) => {
    setRating(star); // update locally first
    try {
      const token = localStorage.getItem("token");
      //it posts the rating to the backend
      await axios.post(
        `http://127.0.0.1:8000/api/items/${itemId}/rate/`,
        { rating: star },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Rating saved!");
    } catch (err) {
      console.error("Error saving rating:", err);
    }
  };

  return (
    <div className="rating" style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star}>
          <i
            style={{ color, cursor: 'pointer' }}
            className={(hover || rating) >= star ? 'fas fa-star' : 'far fa-star'}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => handleClick(star)}
          ></i>
        </span>
      ))}
      {text && <span style={{ marginLeft: '0.5rem' }}>{text}</span>}
    </div>
  );
}
export default Rating;
