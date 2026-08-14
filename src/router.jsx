import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import LoginPage from "./Frontend-components/loginPage";
import CartItems from "./CartPageUser/cart";
import WishList from "./Frontend-components/wishlist";
import HomePage from "./Frontend-components/Home";
import Overview from "./dashboardEle.jsx/dashboard";
import AdminLogin from "./admin.jsx/loginpageAdmin";
import AdminDashboard from "./admin.jsx/adminDashboard";
import AdminProducts from "./admin.jsx/AdminProducts/products";
import AdminCustomers from "./admin.jsx/customers";
// import AdminOrders from "./admin.jsx/orders";
import CategoriesContent from "./admin.jsx/AdminCategories/categoriesContent";
import ProductContent from "./admin.jsx/AdminProducts/productHeaderCOntent";
import OrderPages from "./ordersPage/orderPage";
import ProductLayout from "./userProducts/products1";
import CategoryProduct from "./userProducts/categoryProduct";
import ProductDetail from "./userProducts/deatilProduct";
import Payment from "./CartPageUser/PaymentUI";
// import AdminSideDashBoard from "./admin.jsx/adminDasboard/bodyDashboard"

const CreateRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "home",
        element: <HomePage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },

      {
        path: "wishlist",
        element: <WishList />,
      },
      {
        path: "cart",
        element: <CartItems />,
      },
      {
        path: "payment",
        element: <Payment />,
      },
      {
        path: "myprofile",
        element: <Overview />,
      },
      {
        path: "/users/product",
        element: <ProductLayout />,
        children: [
          {
            path: ":category",
            element: <CategoryProduct />,
          },
          {
            path: "detail/:id",
            element: <ProductDetail />,
          },
        ],
      },
    ],
  },
  {
    path: "admin/login",
    element: <AdminLogin />,
  },
  {
    path: "admin",
    element: <AdminDashboard />,
    children: [
      {
        path: "products",
        element: <AdminProducts />,
        children: [
          { path: "productlist", element: <ProductContent /> },
          { path: "categorylist", element: <CategoriesContent /> },
        ],
      },
      // {path:"dashboard" , element:<AdminSideDashBoard/>},
      { path: "customers", element: <AdminCustomers /> },
      { path: "orders", element: <OrderPages /> },
    ],
  },
]);

export default CreateRouter;
