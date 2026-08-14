import { useEffect } from "react";
import { useState } from "react";
import { toast } from "react-hot-toast";

const Payment = () => {
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [cartItems, setcartItems] = useState([]);
  const [mobile, setmobile] = useState("");
  const [address, setaddress] = useState("");
  const [selectBank, setselectBank] = useState("");
  const user_token = localStorage.getItem("user_token");
  const [Info, setInfo] = useState(false);
  const [cardNumber, setcardNumber] = useState("");
  const [DateTime, setDateTime] = useState("");
  const [CVV, setCVV] = useState("");
  const [HolderName, setHolderName] = useState("");
  const [Paymentupi, setPaymentupi] = useState("");

  async function paymentHandler() {
    if (mobile.trim() === "") {
      setInfo(true);
      toast.error("Mobile number is required");
      return;
    }

    if (address.trim() === "") {
      setInfo(true);
      toast.error("Address is required");
      return;
    }

    if (selectedMethod === "card") {
      if (cardNumber.trim() === "") {
        toast.error("Card number is required");
        return;
      }

      if (DateTime.trim() === "") {
        toast.error("Expiry date is required");
        return;
      }

      if (CVV.trim() === "") {
        toast.error("CVV is required");
        return;
      }

      if (HolderName.trim() === "") {
        toast.error("Card holder name is required");
        return;
      }
    }

    if (selectedMethod === "upi") {
      if (Paymentupi.trim() === "") {
        toast.error("UPI ID is required");
        return;
      }
    }

    if (selectedMethod === "netbanking") {
      if (selectBank === "") {
        toast.error("Please select your bank");
        return;
      }
    }

    const userdata = {
      mobile: mobile,
      address: address,
      paymentMethod: selectedMethod,
      bank: selectedMethod === "netbanking" ? selectBank : null,
    };

    try {
      const response = await fetch("http://localhost:3000/orders/place", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user_token}`,
        },
        body: JSON.stringify(userdata),
      });

      const responseData = await response.json();

      console.log(responseData);

      if (responseData.status === "success") {
        toast.success(responseData.msg);

        setmobile("");
        setaddress("");
        setselectBank("");
        setcardNumber("");
        setDateTime("");
        setCVV("");
        setHolderName("");
        setPaymentupi("");
      }
    } catch (error) {
      console.log("Fetching Error");
    }
  }

  const userCartData = async () => {
    try {
      const response = await fetch("http://localhost:3000/cart", {
        method: "GET",
        headers: {
          Authorization: `bearer ${user_token}`,
        },
      });
      const data = await response.json();
      const finalData = data.data;
      setcartItems(finalData);
      // console.log(finalData);
    } catch (error) {
      console.log("there is some fetching error");
    }
  };

  useEffect(() => {
    userCartData();
  }, []);

  const totalCost = Array.isArray(cartItems)
    ? cartItems.reduce((acc, item) => {
        return acc + item.totalPrice;
      }, 0)
    : 0;

  const paymentMethods = [
    {
      id: "card",
      icon: "credit_card",
      title: "Credit/Debit Card",
      description: "Visa, Mastercard, Rupay & more",
    },
    {
      id: "upi",
      icon: "mobile_screen_share",
      title: "UPI",
      description: "Google Pay, PhonePe, Paytm",
    },
    {
      id: "netbanking",
      icon: "account_balance",
      title: "NetBanking",
      description: "Pay through your favourite bank",
    },
    {
      id: "cod",
      icon: "payments",
      title: "Cash on delivery",
      description: "Pay at your doorstep",
    },
  ];

  const renderPaymentContent = () => {
    if (selectedMethod === "card") {
      return (
        <div className="payment-content">
          <h3 className="cursor-pointer">Credit/Debit Card</h3>

          <input
            className="outline-none inputBox"
            type="text"
            placeholder="Card Number"
            value={cardNumber}
            onChange={(e) => setcardNumber(e.target.value)}
          />

          <div className="card-row">
            <input
              className="outline-none inputBox"
              type="text"
              placeholder="MM/YY"
              value={DateTime}
              onChange={(e) => setDateTime(e.target.value)}
            />

            <input
              className="outline-none inputBox"
              type="text"
              placeholder="CVV"
              value={CVV}
              onChange={(e) => setCVV(e.target.value)}
            />
          </div>

          <input
            className="outline-none inputBox"
            type="text"
            placeholder="Card Holder Name"
            value={HolderName}
            onChange={(e) => setHolderName(e.target.value)}
          />
          <button className="selectBtn" onClick={() => paymentHandler()}>
            Continue
          </button>
        </div>
      );
    }

    if (selectedMethod === "upi") {
      return (
        <div className="payment-content">
          <h3>Pay using UPI</h3>

          <input
            className="outline-none inputBox"
            type="text"
            placeholder="Enter UPI ID"
            value={Paymentupi}
            onChange={(e) => setPaymentupi(e.target.value)}
          />

          <button className="selectBtn" onClick={() => paymentHandler()}>
            Continue
          </button>
        </div>
      );
    }

    if (selectedMethod === "netbanking") {
      return (
        <div className="payment-content">
          <h3 className="text-[29px]">NetBanking</h3>
          <select
            className="selectBankForPayment"
            onChange={(e) => setselectBank(e.target.value)}
            value={selectBank}
          >
            <option>Select your bank</option>
            <option>State Bank of India</option>
            <option>HDFC Bank</option>
            <option>ICICI Bank</option>
            <option>Axis Bank</option>
          </select>

          <button className="selectBtn" onClick={() => paymentHandler()}>
            Continue
          </button>
        </div>
      );
    }

    if (selectedMethod === "cod") {
      return (
        <div className="payment-content">
          <h3>Cash on Delivery</h3>

          <p className="paragraphTag">
            You can pay when your order is delivered to your address.
          </p>

          <button className="selectBtn" onClick={() => paymentHandler()}>
            Place Order
          </button>
        </div>
      );
    }
  };

  return (
    <section className="payment-section">
      <div className="payment-container">
        <div className="main-card">
          <h2 className="text-[30px]">Select Payment Method</h2>

          <div className="payment-body">
            <div className="payment-methods">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`payment-method ${
                    selectedMethod === method.id ? "selected" : ""
                  }`}
                  onClick={() => setSelectedMethod(method.id)}
                >
                  <div className="payment-logo">
                    <span className="material-symbols-outlined">
                      {method.icon}
                    </span>
                  </div>

                  <div className="payment-name">
                    <h3 className="text-[20px]">{method.title}</h3>
                    <p>{method.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="payment-details">{renderPaymentContent()}</div>
          </div>
        </div>

        <div className="confirm-details">
          <div className="payment-image">
            <img
              src="https://adn-static1.nykaa.com/media/wysiwyg/Payments/desktop-icons/payment-icon.svg"
              alt="Payment"
            />
          </div>

          <div className="bag-details">
            <div className="bag-row">
              <span>Mobile Number: </span>
              <input
                value={mobile}
                onChange={(e) => {
                  setmobile(e.target.value);
                  setInfo(false);
                }}
                // className="mobileInput {}"
                className={Info ? "mobileInput ErrorInput" : "mobileInput"}
                placeholder="+91 XXXXXXXXXX"
              ></input>
            </div>

            <div className="bag-row">
              <span>Delivery Address : </span>
              <textarea
                className={Info ? "addressArea ErrorInput" : "addressArea"}
                value={address}
                placeholder="Pleae Enter Your Address Here..."
                onChange={(e) => {
                  setaddress(e.target.value);
                  setInfo(false);
                }}
              ></textarea>
            </div>

            <div className="bag-row w-[70%]">
              {cartItems && (
                <div className="priceItems">
                  <span>Total Items: {cartItems.length}</span>
                  <span>$ {totalCost}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Payment;
