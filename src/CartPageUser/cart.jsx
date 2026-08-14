import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setCart } from "../redux/cartSlice";

function CartItems() {
const dispatch = useDispatch();
  const navigate = useNavigate();
  const user_token = localStorage.getItem("user_token");
  const [cartItems, setcartItems] = useState([]);
  // console.log(user_token)

  const DeleteProduct = async (itemId) => {
    console.log(itemId);
    try {
      const DeleteCart = await fetch(
        `http://localhost:3000/cart/delete/${itemId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            authorization: `bearer ${user_token}`,
          },
        },
      );
      const response = await DeleteCart.json();
      console.log(response);
       if(response.status==="success"){
        toast.success(response.msg)
        CartData();
       }
       if(response.status==="fail"){
        toast.success(response.msg)
       }
    } catch (error) {
      console.log("Something went Wrong");
    }
  };

  const SubTotal = cartItems.reduce((acc, item) => {
    return acc + item.totalPrice;
  }, 0);


  //  console.log(SubTotal)

  const CartData = async () => {
    try {
      const orderProduct = await fetch("http://localhost:3000/cart", {
        method: "GET",
        headers: {
          authorization: `Bearer ${user_token}`,
        },
      });
      const data = await orderProduct.json();
      console.log(data.data);
       const totalItems = data.data.reduce(
      (total, item) => total + item.quantity,
      0
    );

    dispatch(setCart(totalItems));
      setcartItems(data.data);
    } catch (error) {
      console.log("there is some error");
    }
  };

  useEffect(() => {
    CartData();
  }, []);

  async function increaseQuantity(cartId, quantity) {
    const increase = Number(quantity) + 1;
    try {
      const updateData = await fetch(
        `http://localhost:3000/cart/update/${cartId}?quantity=${increase}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            authorization: `bearer ${user_token}`,
          },
        },
      );

      const response = await updateData.json();
      if (response.status === "success") {
        CartData();
      }
      console.log(response);
    } catch (error) {
      msg: (error, console.log("Some Issue In Your Fetching"));
    }
  }

  async function decreaseQuantiy(cartId, quantity) {
    const decrease = Number(quantity) - 1;
    if (decrease < 1) {
      return;
    }
    try {
      const updateData = await fetch(
        `http://localhost:3000/cart/update/${cartId}?quantity=${decrease}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            authorization: `bearer ${user_token}`,
          },
        },
      );

      const response = await updateData.json();
      if (response.status === "success") {
        CartData();
      }
      console.log(response);
    } catch (error) {
      msg: (error, console.log("Some Issue In Your Fetching"));
    }
  }

  const ContinueShopping = () => {
    navigate("/home");
  };

  const CheckOutSubmit = () => {
    navigate("/Payment");
  };

  return (
    <div className="min-h-screen bg-gray-100 px-8 py-10">
      <h2 className="mb-8 text-3xl font-bold">Shopping Cart</h2>
      <div className="shoppingCartDiv ">
        <div className="outerProductcart">
          {cartItems.length===0 ? 
          <span className="cartItemEmpty">....Hold products while you keep looking....</span>
          :
          cartItems?.map((items, index) => {
            return (
              <div className="outerCartName" key={index}>
                <div className="cartImgTag">
                  <img src={items.productId.image} className="imgcart" />
                </div>
                <div className="CartContent">
                  <div className="headingContent">
                    <h1 className="text-[20px]">{items.productId.title}</h1>
                  </div>
                  <div className="quantityOptions">
                    <div className="cartQunatityCounter">
                      <button
                        onClick={() =>
                          decreaseQuantiy(items._id, items.quantity)
                        }
                      >
                        ⬇️
                      </button>
                      <span className="quantitySpan">{items.quantity}</span>
                      <button
                        onClick={() =>
                          increaseQuantity(items._id, items.quantity)
                        }
                      >
                       ⬆️
                      </button>
                    </div>
                    <div>
                      <h1 className="text-[20px]">Price:${items.totalPrice}</h1>
                    </div>
                  </div>
                </div>

                <button
                  className="deleteBtn"
                  onClick={() => DeleteProduct(items._id)}
                >
                  Delete Product
                </button>
              </div>
            );
          })}
        </div>

        <div className="finalPriceDiv">
          <div>
            <h3 className="font-semibold">Cart Summary</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹ {SubTotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <hr />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>₹{SubTotal}</span>
            </div>
            <button
              onClick={ContinueShopping}
              className="mt-4 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Continue Shopping
            </button>
            <button
              onClick={CheckOutSubmit}
              className="mt-4 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              CheckOut
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItems;
