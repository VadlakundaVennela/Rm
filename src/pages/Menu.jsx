import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import MenuCard from "../components/MenuCard";

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch menu items
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/menu");

        console.log("MENU DATA:", response.data);

        setMenuItems(response.data);
      } catch (error) {
        console.error("Error fetching menu:", error);

        setError(
          "Unable to load menu items. Make sure JSON Server is running on port 3000."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  // Get unique categories
  const categories = [
    "All",
    ...new Set(
      menuItems
        .map((item) => item.category)
        .filter(Boolean)
    ),
  ];

  // Search + Filter
  let filteredItems = menuItems.filter((item) => {
    const itemName = item.name || "";
    const itemDescription = item.description || "";
    const itemCategory = item.category || "";

    const matchesSearch =
      itemName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      itemDescription
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || itemCategory === category;

    return matchesSearch && matchesCategory;
  });

  // Sorting
  if (sort === "low") {
    filteredItems = [...filteredItems].sort(
      (a, b) => Number(a.price) - Number(b.price)
    );
  }

  if (sort === "high") {
    filteredItems = [...filteredItems].sort(
      (a, b) => Number(b.price) - Number(a.price)
    );
  }

  if (sort === "name") {
    filteredItems = [...filteredItems].sort((a, b) =>
      (a.name || "").localeCompare(b.name || "")
    );
  }

  // Loading
  if (loading) {
    return (
      <div className="menu-page">
        <div className="loading">
          Loading menu items...
        </div>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="menu-page">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>

          <button
            className="primary-button"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-page">

      {/* HEADER */}
      <div className="menu-header">
        <div>
          <h1>Our Menu</h1>
          <p>Explore our delicious dishes</p>
        </div>

        <Link to="/add" className="add-menu-btn">
          + Add New Menu
        </Link>
      </div>

      {/* SEARCH + FILTER */}
      <div className="menu-controls">

        <input
          type="text"
          placeholder="Search dishes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="menu-search"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="menu-select"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="menu-select"
        >
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      {/* COUNT */}
      <div className="menu-count">
        Showing {filteredItems.length} dish
        {filteredItems.length !== 1 ? "es" : ""}
      </div>

      {/* MENU CARDS */}
      {filteredItems.length > 0 ? (

        <div className="menu-grid">

          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
            />
          ))}

        </div>

      ) : (

        <div className="no-menu">
          <h2>No dishes found</h2>
          <p>
            Try another search or category.
          </p>
        </div>

      )}

    </div>
  );
}

export default Menu;