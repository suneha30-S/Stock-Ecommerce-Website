import { NavLink, Outlet } from "react-router-dom";
import ProductContent from "./productHeaderCOntent";

const ProductHeader = () => {
  return (
    <div className=" flex flex-col gap-5">
      <div className="flex flex-row gap-6 text-2xl">
        <NavLink  className={({ isActive }) =>
              `px-4 py-1 rounded-lg transition duration-200 ${
                isActive
                  ? "bg-red-400 text-white"
                  : "hover:bg-white"
              }`
            } to={"productlist"}><h3>Products</h3></NavLink>
      <NavLink  className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition duration-200 ${
                isActive
                  ? "bg-red-400 text-white"
                  : "hover:bg-white"
              }`
            }  to={"categorylist"}><h3>Categorises</h3></NavLink>
      </div>
      <Outlet/>
    </div>
  );
};
export default ProductHeader;
