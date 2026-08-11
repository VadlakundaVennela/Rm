import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addFavorite,
  removeFavorite
} from "../features/favoriteSlice";

function MenuCard({ item }) {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites?.items || []
  );

  if (!item) {
    return null;
  }

  const isFavorite = favorites.some(
    (fav) => String(fav.id) === String(item.id)
  );

  const handleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(item.id));
    } else {
      dispatch(addFavorite(item));
    }
  };

  const fallbackImage =
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80";

  return (
    <div className="menu-card">

      {/* IMAGE */}
      <div className="menu-image-container">
        <img
          src={item.image || fallbackImage}
          alt={item.name || "Menu item"}
          className="menu-card-image"
          onError={(e) => {
            if (e.target.src !== fallbackImage) {
              e.target.src = fallbackImage;
            }
          }}
        />

        {/* FAVORITE */}
        <button
          className={`favorite-btn ${
            isFavorite ? "active" : ""
          }`}
          type="button"
          onClick={handleFavorite}
          title={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      {/* CONTENT */}
      <div className="menu-card-content">

        <span className="menu-category">
          {item.category || "Food"}
        </span>

        <h2 className="menu-card-title">
          {item.name || "Unnamed Dish"}
        </h2>

        <p className="menu-card-description">
          {item.description || "Delicious food item."}
        </p>

        {/* FOOD DETAILS */}
        <div className="menu-extra-details">

          <div>
            ⭐ {item.rating || "N/A"}
          </div>

          <div>
            ⏱️ {item.prepTime || "N/A"}
          </div>

          <div>
            🍽️ {item.serving || "N/A"}
          </div>

          <div>
            {item.type || "N/A"}
          </div>

          <div>
            🌶️ {item.spiceLevel || "N/A"}
          </div>

        </div>

        {/* PRICE */}
        <div className="menu-card-bottom">

          <span className="menu-price">
            ₹{item.price || 0}
          </span>

          <span className="menu-calories">
            {item.calories || 0} cal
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
