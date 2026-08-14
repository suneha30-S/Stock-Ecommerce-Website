import { useState } from "react";
import DashboardContent from "./dasboardContent";
import { useNavigate } from "react-router-dom";
function Overview() {
  const navigate = useNavigate();
  const [Orders, setOrders] = useState();

  const handleLogout = async (e) => {
    e.preventDefault();
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleOrders = async (e) => {
    console.log("button clicked , suneha ")
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/user/orders", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if(data===null){
        console.log("data is not found")
      }
      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div id="navigations">
        <div className="max-w-7xl mx-auto flex gap-8 px-6 py-8">
          <div className="w-64 border rounded-lg shadow-sm bg-white">
            <div className="p-4 border-b cursor-pointer hover:bg-gray-100">
              <h4 className="font-semibold">Overview</h4>
            </div>

            <div className="p-4 border-b cursor-pointer hover:bg-gray-100">
              <button onClick={handleOrders} className="font-semibold">
                Orders & Returns
              </button>
            </div>

            <div className="p-4 border-b cursor-pointer hover:bg-gray-100">
              <h4 className="font-semibold">My Reviews</h4>
            </div>

            <div className="p-4 border-b cursor-pointer hover:bg-gray-100">
              <h4 className="font-semibold">My Lists</h4>
            </div>

            <div className="p-4 border-b cursor-pointer hover:bg-gray-100">
              <h4 className="font-semibold">Alerts & Communications</h4>
            </div>

            <div className="p-4 border-b cursor-pointer hover:bg-gray-100">
              <h4 className="font-semibold">Help Center</h4>
            </div>

            <div className="p-4 cursor-pointer text-red-600 hover:bg-red-50">
              <button onClick={handleLogout} className="font-semibold ">
                Log Out
              </button>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-center gap-4 border rounded-lg p-4 shadow hover:shadow-lg transition">
                <img
                  src="https://img.dealdrop.com/fit-in/120x120/logos/greenhousejuice.com-logo-coupons.png"
                  alt=""
                  className="w-20 h-20 object-contain"
                  />

                <div>
                  <h3 className="font-semibold text-lg">Orders & Returns</h3>
                  <button className="text-gray-500 text-sm">
                    Check order status, make a return or write a review.
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4 border rounded-lg p-4 shadow hover:shadow-lg transition">
                <img
                  src="https://cdn2.vectorstock.com/i/thumb-large/65/16/account-settings-line-icon-on-white-vector-37196516.jpg"
                  alt=""
                  className="w-20 h-20 object-contain"
                />

                <div>
                  <h3 className="font-semibold text-lg">Account Settings</h3>
                  <p className="text-gray-500 text-sm">
                    Change personal information and update your address book.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 border rounded-lg p-4 shadow hover:shadow-lg transition">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2WXknN7ZMlm440pmAYQP5ZefIW1Yc-wO7bQ&usqp=CAU"
                  alt=""
                  className="w-20 h-20 object-contain"
                />

                <div>
                  <h3 className="font-semibold text-lg">
                    Alerts & Communications
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Manage email subscriptions and alerts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <DashboardContent />
      </div>
    </>
  );
}

export default Overview;
