import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddMenu() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.category.trim() ||
      !formData.price ||
      !formData.description.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      const newMenu = {
        name: formData.name.trim(),
        category: formData.category.trim(),
        price: Number(formData.price),
        description: formData.description.trim(),
        image:
          formData.image.trim() ||
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      };

      console.log("Adding menu:", newMenu);

      const response = await api.post("/menu", newMenu);

      console.log("Added successfully:", response.data);

      alert("Menu item added successfully!");

      navigate("/menu");
    } catch (error) {
      console.error("ADD MENU ERROR:", error);

      if (error.response) {
        console.error("Server response:", error.response.data);
        console.error("Status:", error.response.status);
      }

      alert(
        "Unable to add menu item. Make sure JSON Server is running on port 3000."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">

        <h1>Add New Menu Item</h1>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="form-group">
            <label>Dish Name *</label>

            <input
              type="text"
              name="name"
              placeholder="Enter dish name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category */}
          <div className="form-group">
            <label>Category *</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="South Indian">South Indian</option>
              <option value="North Indian">North Indian</option>
              <option value="Chinese">Chinese</option>
              <option value="Italian">Italian</option>
              <option value="Fast Food">Fast Food</option>
              <option value="Desserts">Desserts</option>
              <option value="Beverages">Beverages</option>
              <option value="Non-Veg">Non-Veg</option>
            </select>
          </div>

          {/* Price */}
          <div className="form-group">
            <label>Price *</label>

            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description *</label>

            <textarea
              name="description"
              placeholder="Enter dish description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* Image */}
          <div className="form-group">
            <label>Image URL</label>

            <input
              type="url"
              name="image"
              placeholder="Enter image URL"
              value={formData.image}
              onChange={handleChange}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Menu Item"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default AddMenu;