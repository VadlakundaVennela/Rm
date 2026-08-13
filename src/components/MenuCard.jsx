import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../features/favoriteSlice";

function MenuCard({ item }) {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites?.items || []
  );

  if (!item) {
    return null;
  }

  const isFavorite = favorites.some(
    (favorite) => String(favorite.id) === String(item.id)
  );

  const handleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(item.id));
    } else {
      dispatch(addFavorite(item));
    }
  };

  return (
    <div className="menu-card">

      {/* IMAGE */}
      <div className="menu-image-container">
        <img
          src={item.image || "/images/food-placeholder.jpg"}
          alt={item.name || "Menu item"}
          className="menu-card-image"
          onError={(e) => {
            e.currentTarget.src = "/images/food-placeholder.jpg";
          }}
        />

        {/* FAVORITE BUTTON */}
        <button
          type="button"
          className={`favorite-btn ${isFavorite ? "active" : ""}`}
          title={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          onClick={handleFavorite}
        >
          {isFavorite ? "♥" : "♡"}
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

        {/* EXTRA INFORMATION */}
        <div className="menu-card-info">

          {item.rating && (
            <span>
              ⭐ {item.rating}
            </span>
          )}

          {item.prepTime && (
            <span>
              ⏱ {item.prepTime}
            </span>
          )}

          {item.type && (
            <span>
              🍴 {item.type}
            </span>
          )}

        </div>

        {/* PRICE */}
        <div className="menu-card-bottom">
          <span className="menu-price">
            ₹{item.price || 0}
          </span>
        </div>

        {/* BUTTONS */}
        <div className="menu-card-actions">

          <Link
            to={`/menu/${item.id}`}
            className="view-btn"
          >
            View Details
          </Link>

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