import { useSelector, useDispatch } from "react-redux";
import { removeFavorite } from "../features/favoriteSlice";

function Favorites() {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites?.items || []
  );

  const handleRemove = (id) => {
    dispatch(removeFavorite(id));
  };

  return (
    <div className="favorites-page">

      <h1>❤️ Favorite Dishes</h1>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <h2>No favorite dishes yet</h2>

          <p>
            Go to the Menu page and click the ♡ button
            to add dishes to your favorites.
          </p>
        </div>
      ) : (
        <div className="favorites-grid">

          {favorites.map((item) => (
            <div
              className="favorite-card"
              key={item.id}
            >

              <img
                src={
                  item.image ||
                  "https://via.placeholder.com/500x300?text=Food"
                }
                alt={item.name}
                className="favorite-image"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/500x300?text=Food";
                }}
              />

              <div className="favorite-bottom">

                <span className="menu-category">
                  {item.category}
                </span>

                <h2>{item.name}</h2>

                <p>{item.description}</p>

                <p className="favorite-price">
                  ₹{item.price}
                </p>

                <p>
                  ⭐ {item.rating || "N/A"}
                </p>

                <p>
                  ⏱️ {item.prepTime || "N/A"}
                </p>

                <button
                  className="remove-favorite-btn"
                  onClick={() =>
                    handleRemove(item.id)
                  }
                >
                  Remove from Favorites
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Favorites;