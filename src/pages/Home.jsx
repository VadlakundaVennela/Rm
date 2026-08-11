import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">

      {/* ================= HERO SECTION ================= */}
      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <div className="hero-icon">
            🍽️
          </div>

          <h1>
            Welcome to Our Restaurant
          </h1>

          <p>
            Discover delicious dishes, explore our menu,
            and enjoy an unforgettable dining experience.
          </p>

          <div className="hero-buttons">

            <Link
              to="/menu"
              className="hero-button"
            >
              Explore Menu
            </Link>

            <Link
              to="/favorites"
              className="hero-secondary-button"
            >
              ❤️ My Favorites
            </Link>

          </div>

        </div>
      </section>


      {/* ================= RESTAURANTS ================= */}
      <section className="home-section">

        <div className="section-heading">

          <span className="section-small-title">
            OUR RESTAURANTS
          </span>

          <h2>
            Choose Your Favorite Restaurant
          </h2>

          <p>
            Experience delicious food and excellent service
            at our restaurants.
          </p>

        </div>


        <div className="restaurant-grid">

          {/* Restaurant 1 */}
          <div className="restaurant-card">

            <div className="restaurant-image-container">

              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
                alt="Spicy Village"
              />

              <span className="restaurant-badge">
                ⭐ Popular
              </span>

            </div>

            <div className="restaurant-card-content">

              <h3>
                Spicy Village
              </h3>

              <p className="restaurant-location">
                📍 Hyderabad
              </p>

              <p>
                Authentic Indian cuisine with delicious
                traditional flavors.
              </p>

              <Link
                to="/menu"
                className="restaurant-button"
              >
                View Menu
              </Link>

            </div>

          </div>


          {/* Restaurant 2 */}
          <div className="restaurant-card">

            <div className="restaurant-image-container">

              <img
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9"
                alt="Italian Delight"
              />

              <span className="restaurant-badge">
                🍕 Italian
              </span>

            </div>

            <div className="restaurant-card-content">

              <h3>
                Italian Delight
              </h3>

              <p className="restaurant-location">
                📍 Hyderabad
              </p>

              <p>
                Fresh and delicious Italian dishes prepared
                with quality ingredients.
              </p>

              <Link
                to="/menu"
                className="restaurant-button"
              >
                View Menu
              </Link>

            </div>

          </div>


          {/* Restaurant 3 */}
          <div className="restaurant-card">

            <div className="restaurant-image-container">

              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947"
                alt="BBQ Nation"
              />

              <span className="restaurant-badge">
                🔥 BBQ
              </span>

            </div>

            <div className="restaurant-card-content">

              <h3>
                BBQ Nation
              </h3>

              <p className="restaurant-location">
                📍 Hyderabad
              </p>

              <p>
                Enjoy delicious grilled and BBQ dishes
                with family and friends.
              </p>

              <Link
                to="/menu"
                className="restaurant-button"
              >
                View Menu
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* ================= WHY CHOOSE US ================= */}
      <section className="why-section">

        <div className="section-heading">

          <span className="section-small-title">
            WHY CHOOSE US
          </span>

          <h2>
            Everything You Need in One Place
          </h2>

        </div>


        <div className="features-grid">

          <div className="feature-card">

            <div className="feature-icon">
              🍴
            </div>

            <h3>
              Delicious Food
            </h3>

            <p>
              Enjoy a wide variety of delicious dishes
              prepared with quality ingredients.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              ❤️
            </div>

            <h3>
              Save Favorites
            </h3>

            <p>
              Save your favorite dishes and easily
              find them whenever you want.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              ⭐
            </div>

            <h3>
              Quality Service
            </h3>

            <p>
              We provide a great dining experience
              with quality service.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-icon">
              🔍
            </div>

            <h3>
              Easy Search
            </h3>

            <p>
              Quickly search and filter dishes to
              find exactly what you want.
            </p>

          </div>

        </div>

      </section>


      {/* ================= OFFERS ================= */}
      <section className="offers-section">

        <div className="section-heading">

          <span className="section-small-title">
            SPECIAL OFFERS
          </span>

          <h2>
            Today's Best Deals
          </h2>

        </div>


        <div className="offers-grid">

          <div className="offer-card">

            <div className="offer-icon">
              🎁
            </div>

            <h3>
              20% OFF
            </h3>

            <p>
              Get 20% off on your first order.
            </p>

            <Link
              to="/menu"
              className="offer-button"
            >
              Order Now
            </Link>

          </div>


          <div className="offer-card">

            <div className="offer-icon">
              🚚
            </div>

            <h3>
              FREE DELIVERY
            </h3>

            <p>
              Free delivery on orders above ₹500.
            </p>

            <Link
              to="/menu"
              className="offer-button"
            >
              Order Now
            </Link>

          </div>


          <div className="offer-card">

            <div className="offer-icon">
              🔥
            </div>

            <h3>
              WEEKEND SPECIAL
            </h3>

            <p>
              Enjoy special weekend offers on selected dishes.
            </p>

            <Link
              to="/menu"
              className="offer-button"
            >
              Explore
            </Link>

          </div>

        </div>

      </section>


      {/* ================= CALL TO ACTION ================= */}
      <section className="home-cta">

        <div className="home-cta-content">

          <h2>
            Hungry? Let's Find Something Delicious!
          </h2>

          <p>
            Explore our menu and discover your next
            favorite dish.
          </p>

          <Link
            to="/menu"
            className="cta-button"
          >
            Explore Menu 🍽️
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;