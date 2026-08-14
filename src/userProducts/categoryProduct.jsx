import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Stars from "./stars";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { addWishlist } from "../redux/wishlistSlice";
import { setWishlist } from "../redux/wishlistSlice";

const CategoryProduct = () => {
  const [Product, setProduct] = useState([]);
  const [Wishes, setWishes] = useState([]);

  const { category } = useParams();
  const user_token = localStorage.getItem("user_token");
  const navigate = useNavigate();

  useEffect(() => {
    const productCategory = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/admin/products?category=${category}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${user_token}`,
            },
          },
        );
        const data = await response.json();
        const filterCategoryProducts = data.products.filter(
          (product) => product.category === category,
        );

        setProduct(filterCategoryProducts);
      } catch (error) {
        console.log("there is some error");
      }
    };

    productCategory();
  }, [category]);


const dispatch = useDispatch();

  useEffect(() => {
    const getWishlist = async () => {
      try {
        const response = await fetch("http://localhost:3000/wishlist", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user_token}`,
          },
        });

        const data = await response.json();
        dispatch(setWishlist(data.data.length));
        setWishes(data.data);
      } catch (error) {
        console.log("Error while fetching wishlist");
      }
    };

    getWishlist();
  }, []);

  const AddWishlist = async (productId) => {
    const alreadyExists = Wishes.some(
      (item) => item.productId?._id === productId,
    );

    if (alreadyExists) {
      toast.error("Already added to wishlist");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3000/wishlist/add/${productId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user_token}`,
          },
        },
      );

      const data = await response.json();

      if (data.status === "success") {
        toast.success(data.msg);

        setWishes((prev) => [
          ...prev,
          {
            productId: {
              _id: productId,
            },
          },
        ]);
        dispatch(addWishlist())
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="productCards">
      {Product.map((products, index) => {
        const isWishlisted = Wishes.some(
          (item) => item.productId?._id === products._id,
        );

        return (
          <div
            className="productCard"
            key={index}
            onClick={() => navigate(`/users/product/detail/${products._id}`)}
          >
            <div className="wishlistDiv">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  AddWishlist(products._id);
                }}
                className={
                  isWishlisted ? "text-red-500 text-3xl" : "text-black text-3xl"
                }
              >
                {isWishlisted ? "♥" : "♡"}
              </button>
            </div>

            <div className="innerProductCard">
              <img src={products.image} />
            </div>

            <div className="productPricecontent">
              <h1 className="text-[30px]">{products.title}</h1>

              <h1 className="text-[20px]">${products.price}</h1>

              <div className="productStockContent">
                <h1>Stock: {products.stock}</h1>

                <span className="ratingSpan">
                  <h1>Rating: {products.ratings}</h1>

                  <h1>
                    <Stars rating={products.ratings} />
                  </h1>
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CategoryProduct;
