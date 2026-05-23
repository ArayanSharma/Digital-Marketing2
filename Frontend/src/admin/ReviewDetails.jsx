import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const Review = () => {
  const[reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/review");
        setReviews(response.data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div>
      <h2>Review Details</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Company Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Service</th>
            <th>Message</th>
            
          </tr>
        </thead>
        <tbody>
          {reviews.map((review) => (
            <tr key={review._id}>
              <td>{review.name}</td>
              <td>{review.companyName}</td>
              <td>{review.email}</td>
              <td>{review.mobile}</td>
              <td>{review.service}</td>
              <td>{review.message}</td>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Review;