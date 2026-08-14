import { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setWishlist } from "../redux/wishlistSlice";
import { removeWishlist } from "../redux/wishlistSlice";

const WishList = () => {
  const dispatch=  useDispatch();
  const [WishlistItems, setWishlistItems] = useState([]);

  const user_token = localStorage.getItem("user_token");

  useEffect(()=>{
    const AddedProductsInWishlist = async () => {
      try {
        const FavProducts = await fetch("http://localhost:3000/wishlist", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${user_token}`,
          },
        });
        const Data = await FavProducts.json();
        const FinalItems = Data.data;
        dispatch(setWishlist(FinalItems.length))
        setWishlistItems(FinalItems);
      } catch (error) {
        console.log("Error While Fetching Data...");
      }
    };

    AddedProductsInWishlist()
  },)

  const DeleteProductInWishlist = async (wishlistId) => {
  try {
    const DeleteFav = await fetch(
      `http://localhost:3000/wishlist/delete/${wishlistId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${user_token}`,
        },
      }
    );

    const DeletedItem = await DeleteFav.json();

    if (DeletedItem.status === "success") {
      toast.success(DeletedItem.msg);

      setWishlistItems((prev) =>
        prev.filter((item) => item._id !== wishlistId)
      );
      
      dispatch(removeWishlist())

    }
  } catch (error) {
    console.log("Error While Fetching Data...");
  }
};


  return (
    <div className="wishCard">
      {WishlistItems.length === 0 ? (
        <span className="noItem">...Things I love, all in one place ♥... </span>
      ) : (
        WishlistItems.map((items, index) => {
          // console.log(items);
          return (
            <div key={index} className="FavWIshItem">
              <img className="image" src={items.productId.image} />
              <h1 className="category">{items.productId.category}</h1>
              <h1 className="titlePro">{items.productId.title}</h1>
              <button
                className="deleteBtn"
                onClick={() => DeleteProductInWishlist(items._id)}
              >
                Delete ♥{" "}
              </button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default WishList;
