import { Routes, Route } from "react-router-dom";

// Pages
import Home from "../pages/Home";
import Menu from "../pages/Menu";
import MenuDetails from "../pages/MenuDetails";
import AddMenu from "../pages/AddMenu";
import EditMenu from "../pages/EditMenu";
import Favorites from "../pages/Favorites";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Logout from "../pages/Logout";

// Protected Route
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>

      {/* =========================
          PUBLIC ROUTES
      ========================== */}

      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Menu */}
      <Route path="/menu" element={<Menu />} />

      {/* Menu Details */}
      <Route path="/menu/:id" element={<MenuDetails />} />

      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Signup */}
      <Route path="/signup" element={<Signup />} />


      {/* =========================
          PROTECTED ROUTES
      ========================== */}

      <Route element={<ProtectedRoute />}>

        {/* Favorites */}
        <Route
          path="/favorites"
          element={<Favorites />}
        />

        {/* Add Menu */}
        <Route
          path="/add"
          element={<AddMenu />}
        />

        {/* Edit Menu */}
        <Route
          path="/edit/:id"
          element={<EditMenu />}
        />

        {/* Logout */}
        <Route
          path="/logout"
          element={<Logout />}
        />

      </Route>


      {/* =========================
          404 PAGE
      ========================== */}

      <Route
        path="*"
        element={
          <div className="not-found">
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
          </div>
        }
      />

    </Routes>
  );
}

export default AppRoutes;