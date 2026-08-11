import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function MenuDetails() {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMenuItem = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/menu/${id}`);

        console.log("MENU DETAILS:", response.data);
        console.log("IMAGE URL:", response.data.image);

        setItem(response.data);
      } catch (error) {
        console.error("Error fetching menu details:", error);
        setError("Menu item could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItem();
  }, [id]);

  // Loading
  if (loading) {
    return (
      <div className="loading">
        Loading menu details...
      </div>
    );
  }

  // Error
  if (error || !item) {
    return (
      <div className="error-message">
        <h2>Menu item not found</h2>
        <p>{error}</p>

        <Link to="/menu" className="details-button">
          Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="menu-details-page">

      <div className="menu-details">

        {/* IMAGE */}
        <div className="menu-details-image-container">

          <img
            src={item.image}
            alt={item.name}
            className="menu-details-image"
          />

        </div>

        {/* CONTENT */}
        <div className="menu-details-content">

          <span className="details-category">
            {item.category}
          </span>

          <h1>{item.name}</h1>

          <h2>
            ₹{item.price}
          </h2>

          <p>
            {item.description}
          </p>

          <Link
            to="/menu"
            className="details-button"
          >
            Back to Menu
          </Link>

        </div>

      </div>

    </div>
  );
}

export default MenuDetails;