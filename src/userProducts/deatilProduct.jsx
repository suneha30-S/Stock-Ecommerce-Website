import { useEffect, useState } from "react";
import Stars from "./stars";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/cartSlice";

const ProductDetail = () => {
  const dispatch = useDispatch();
  const quantityText = "text-center";
  const { id } = useParams();
  const [ProductInfo, setProductInfo] = useState(null);
  const [currentImage, setcurrentImage] = useState(0);
  const [selectQuantity, setselectQunatity] = useState(1);
  const user_token = localStorage.getItem("user_token");
  const [addedToCart, setAddedToCart] = useState(false);
  // console.log(user_token)
  const productDetailCard = async () => {
    try {
      const response = await fetch(`http://localhost:3000/products/${id}`);
      const data = await response.json();
      setProductInfo(data.product);
    } catch (error) {
      console.log("There is Some Error");
    }
  };

  useEffect(() => {
    productDetailCard();
  }, [id]);

  const Images = ProductInfo
    ? [ProductInfo.image, ...ProductInfo.otherImages]
    : [];

  async function AddtoCartProduct(productId, selectQuantity) {
    try {
      const ProductData = await fetch(
        `http://localhost:3000/cart/add/${productId}?quantity=${selectQuantity}`,
        {
          method: "POST",
          headers: {
            authorization: `Bearer ${user_token}`,
          },
        },
      );

      const response = await ProductData.json();
      console.log(response);
      toast.success(response.msg);
      dispatch(addCart(Number(selectQuantity)));
      setAddedToCart(true);
    } catch (error) {
      console.log("There is Some Error In the Content");
    }
  }

  return (
    <div className="detailproductCard">
      <div className="topHeadings">
        <span>Decor /</span>
        <span>Utilities /</span>
        <span>Art /</span>
        <span>Home Improvement /</span>
        <span>Product</span>
      </div>
      {ProductInfo && (
        <div className="data_div">
          <div className="outerImageDiv">
            <div className="slider">
              <button
                className="btn first"
                onClick={() =>
                  setcurrentImage(
                    currentImage === 0 ? Images.length - 1 : currentImage - 1,
                  )
                }
              >
                &#10094;
              </button>
              <img className="slide" src={Images[currentImage]} />
              <button
                className="btn second"
                onClick={() =>
                  setcurrentImage(
                    currentImage === Images.length - 1 ? 0 : currentImage + 1,
                  )
                }
              >
                &#10095;
              </button>
            </div>
            <div className="imagesss">
              <img src={ProductInfo.image} onClick={() => setcurrentImage(0)} />
              {ProductInfo.otherImages.map((img, index) => {
                return (
                  <img
                    className="innerimg"
                    src={img}
                    key={index}
                    onClick={() => setcurrentImage(index + 1)}
                  />
                );
              })}
            </div>
          </div>
          <div className="details">
            <p className="title">{ProductInfo.title}</p>
            <div className="star">
              <Stars rating={ProductInfo.ratings} />
              <span className="gray">165 Reviews</span>
            </div>
            <p className="price">$ {ProductInfo.price}</p>
            <span className="spanHeadingSize">Size(5): Choose Size</span>
            <div className="size">
              <span>53''x 95''</span>
              <span>53''x 95''</span>
              <span>53''x 95''</span>
              <span>53''x 95''</span>
              <span>53''x 95''</span>
            </div>
            <div className="flex">
              <select
                className="quantity"
                value={selectQuantity}
                onChange={(e) => setselectQunatity(e.target.value)}
              >
                <option>Quantity</option>
                <option value="1" className={quantityText}>
                  1
                </option>
                <option value="2" className={quantityText}>
                  2
                </option>
                <option value="3" className={quantityText}>
                  3
                </option>
                <option value="4" className={quantityText}>
                  4
                </option>
                <option value="5" className={quantityText}>
                  5
                </option>
                <option value="6" className={quantityText}>
                  6
                </option>
                <option value="7" className={quantityText}>
                  7
                </option>
              </select>
              <button
                className="addtocart"
                onClick={() =>
                  AddtoCartProduct(ProductInfo._id, selectQuantity)
                }
              >
                {addedToCart ? "Added to Cart 🛒" : "Add to Cart 🛒"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
