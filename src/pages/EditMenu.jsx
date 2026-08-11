import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditMenu() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [menuItem, setMenuItem] = useState({
    name: "",
    category: "",
    price: "",
    rating: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const res = await api.get(`/restaurants/${id}`);
        setMenuItem(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadMenu();
  }, [id]);

  const handleChange = (e) => {
    setMenuItem({
      ...menuItem,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/restaurants/${id}`, menuItem);
      navigate("/menu");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Menu Item</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={menuItem.name}
          onChange={handleChange}
          placeholder="Food Name"
          required
        />

        <input
          type="text"
          name="category"
          value={menuItem.category}
          onChange={handleChange}
          placeholder="Category"
          required
        />

        <input
          type="number"
          name="price"
          value={menuItem.price}
          onChange={handleChange}
          placeholder="Price"
          required
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          value={menuItem.rating}
          onChange={handleChange}
          placeholder="Rating"
          required
        />

        <input
          type="text"
          name="image"
          value={menuItem.image}
          onChange={handleChange}
          placeholder="Image URL"
          required
        />

        <textarea
          name="description"
          value={menuItem.description}
          onChange={handleChange}
          placeholder="Description"
          rows="4"
          required
        />

        <button className="submit-btn" type="submit">
          Update Menu
        </button>
      </form>
    </div>
  );
}

export default EditMenu;