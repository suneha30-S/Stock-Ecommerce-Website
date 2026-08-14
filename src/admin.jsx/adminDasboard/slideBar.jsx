import { NavLink, useNavigate } from "react-router-dom";

function SlideBar() {
  const navigate = useNavigate();

  const LogoutHandler = (e) => {
    e.preventDefault();
    localStorage.removeItem("admin_token");
    navigate("login");
  };

  return (
    <aside className="adminSidebar">
      <div>
        {/* Logo Section */}
        <div className="adminSidebarHeader">
          <img
            className="adminLogo"
            src="https://i.ibb.co/BGP5CcH/KARS.png"
            alt="KARS Logo"
          />

          <h2 className="adminLogoTitle">
            KARS STOCK
          </h2>
        </div>

        {/* Navigation */}
        <nav className="adminNavigation">
          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `adminNavLink ${isActive ? "adminNavLinkActive" : ""}`
            }
          >
            Orders
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `adminNavLink ${isActive ? "adminNavLinkActive" : ""}`
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/admin/customers"
            className={({ isActive }) =>
              `adminNavLink ${isActive ? "adminNavLinkActive" : ""}`
            }
          >
            Customers
          </NavLink>

          <NavLink
            to="/admin/discounts"
            className={({ isActive }) =>
              `adminNavLink ${isActive ? "adminNavLinkActive" : ""}`
            }
          >
            Discounts
          </NavLink>

          <NavLink
            to="/admin/gifts"
            className={({ isActive }) =>
              `adminNavLink ${isActive ? "adminNavLinkActive" : ""}`
            }
          >
            Gift Cards
          </NavLink>

          <NavLink
            to="/admin/pricing"
            className={({ isActive }) =>
              `adminNavLink ${isActive ? "adminNavLinkActive" : ""}`
            }
          >
            Pricing
          </NavLink>

          <NavLink
            to="/admin/login"
            className={({ isActive }) =>
              `adminNavLink ${isActive ? "adminNavLinkActive" : ""}`
            }
          >
            Settings
          </NavLink>
        </nav>
      </div>

      {/* Logout */}
      <div className="adminLogoutSection">
        <button
          className="adminLogoutButton"
          onClick={LogoutHandler}
        >
          Logout
        </button>
      </div>
    </aside>
  );
}

export default SlideBar;