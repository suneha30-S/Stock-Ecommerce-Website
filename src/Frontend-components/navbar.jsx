import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setCart } from "../redux/cartSlice";
import { setWishlist } from "../redux/wishlistSlice";
import { Link } from "react-router-dom";

const NavBar = () => {
  const dispatch = useDispatch();
  const user_token = localStorage.getItem("user_token");
  const [InputField, setInputField] = useState("");
  console.log(InputField);

  const cartCount = useSelector((state) => state.cart.cartCount);

  const wishlistCount = useSelector((state) => state.wishlist.wishlistCount);

  useEffect(() => {
    const getCounts = async () => {
      try {
        const cartResponse = await fetch("http://localhost:3000/cart", {
          headers: {
            Authorization: `Bearer ${user_token}`,
          },
        });
        const cartData = await cartResponse.json();
        const totalCartItems = cartData.data.reduce(
          (total, item) => total + item.quantity,
          0,
        );
        dispatch(setCart(totalCartItems));

        const wishlistResponse = await fetch("http://localhost:3000/wishlist", {
          headers: {
            Authorization: `Bearer ${user_token}`,
          },
        });
        const wishlistData = await wishlistResponse.json();
        dispatch(setWishlist(wishlistData.data.length));
      } catch (error) {
        console.log("Error getting cart/wishlist counts", error);
      }
    };

    if (user_token) {
      getCounts();
    }
  }, [user_token, dispatch]);

  return (
    <header className="NavbarHeader ">
      <div className="navbarOuterDiv ">
        <div className="outerUserBox">
          <Link to="/home">
            <img
              className="imageIcon"
              src="https://i.ibb.co/BGP5CcH/KARS.png"
              alt="KARS Logo"
            />
          </Link>
        </div>

        <div className="searchField">
          <input
            type="search"
            placeholder="Search everything you find ships for free..."
            className=" navbarInputField"
            value={InputField}
            onChange={(e) => setInputField(e.target.value)}
          />

          <button className="searchBtn">Search</button>
        </div>

        <ul className="flex items-center accountlist">
          <li>
            <Link
              to="/login"
              className="flex flex-col items-center hover:text-blue-600 transition-colors"
            >
              <span className="text-2xl">👤</span>
            </Link>
          </li>

          <li className="outline-none">
            <Link
              to="/wishlist"
              className="flex flex-col items-center hover:text-blue-600 transition-colors"
            >
              <span className="WishListResponse">{wishlistCount}</span>
              <span className="wishcart text-2xl">❤️</span>
            </Link>
          </li>

          <li>
            <Link
              to="/cart"
              className="flex flex-col items-center hover:text-blue-600 transition-colors"
            >
              <span className="cartResponse">{cartCount}</span>
              <span className="cartBucket text-2xl">🛒</span>
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default NavBar;
