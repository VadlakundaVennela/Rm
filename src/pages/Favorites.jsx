import { useSelector } from "react-redux";
import MenuCard from "../components/MenuCard";

function Favorites() {
  const favorites = useSelector(
    (state) => state.favorites?.items || []
  );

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
        <div className="menu-grid">
          {favorites.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default Favorites;
