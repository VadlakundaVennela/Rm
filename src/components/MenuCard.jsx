import { Link } from "react-router-dom";

function MenuCard({ item }) {
  if (!item) {
    return null;
  }

  const placeholderImage = "/images/food-placeholder.jpg";

  return (
    <div className="menu-card">

      {/* IMAGE */}
      <div className="menu-image-container">
        <img
          src={item.image || placeholderImage}
          alt={item.name || "Menu item"}
          className="menu-card-image"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = placeholderImage;
          }}
        />

        {/* FAVORITE BUTTON */}
        <button
          type="button"
          className="favorite-btn"
          title="Add to favorites"
        >
          ♡
        </button>
      </div>

      {/* CONTENT */}
      <div className="menu-card-content">

        {/* CATEGORY */}
        <span className="menu-category">
          {item.category || "Food"}
        </span>

        {/* NAME */}
        <h2 className="menu-card-title">
          {item.name || "Unnamed Dish"}
        </h2>

        {/* DESCRIPTION */}
        <p className="menu-card-description">
          {item.description || "Delicious food item."}
        </p>

        {/* INFORMATION */}
        <div className="menu-card-info">

          {/* RATING */}
          {item.rating !== undefined && (
            <span>
              ⭐ {item.rating}
            </span>
          )}

          {/* PREPARATION TIME */}
          {item.prepTime && (
            <span>
              ⏱ {item.prepTime}
            </span>
          )}

          {/* FOOD TYPE */}
          {item.type && (
            <span>
              🍴 {item.type}
            </span>
          )}

          {/* SERVING */}
          {item.serving && (
            <span>
              👥 {item.serving}
            </span>
          )}

        </div>

        {/* SPICE LEVEL */}
        {item.spiceLevel && (
          <div className="menu-spice">
            🌶️ Spice: {item.spiceLevel}
          </div>
        )}

        {/* PRICE */}
        <div className="menu-card-bottom">
          <span className="menu-price">
            ₹{item.price ?? 0}
          </span>
        </div>

        {/* BUTTONS */}
        <div className="menu-card-actions">

          {/* VIEW DETAILS */}
          <Link
            to={`/menu/${item.id}`}
            className="view-btn"
          >
            View Details
          </Link>

          {/* EDIT */}
          <Link
            to={`/edit/${item.id}`}
            className="edit-btn"
          >
            Edit
          </Link>

        </div>

      </div>
    </div>
  );
}

export default MenuCard;