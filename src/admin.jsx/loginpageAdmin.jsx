import { useState } from "react";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function AdminLogin() {
  const navigate = useNavigate();
  const [Adminemail, setAdminemail] = useState("");
  const [Adminpassword, setAdminPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const adminData = {
      email: Adminemail,
      password: Adminpassword,
    };
    console.log("sending", adminData);
    try {
      const response = await fetch("http://localhost:3000/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(adminData),
      });
      const result = await response.json();
      if (result.status === "success") {
        localStorage.setItem("admin_token", result.token);
        toast.success(result.msg);
        navigate("/admin");
      }
      if (result.status === "fail") {
        toast.success(result.msg);
      }
    } catch (error) {
      console.log("there is some error");
    }
  };

  return (
    <div className="flex flex-col items-center border-2 border-grey-950 py-10">
      <div>
        <div className="w-28">
          <img src="https://i.ibb.co/BGP5CcH/KARS.png" />
        </div>
      </div>
      <div className="flex flex-col items-center gap-5">
        <h2 className="text-2xl font-extrabold text">Welcomes You</h2>
        <p>Enter our login credentials</p>
        <div className="gap-4">
          <form className="flex flex-col gap-5">
            <input
              placeholder="Enter email"
              value={Adminemail}
              type="text"
              onChange={(e) => setAdminemail(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div>
              <input
                value={Adminpassword}
                type="password"
                placeholder="Enter Password"
                onChange={(e) => setAdminPassword(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-400 , hover:bg-blue-300 w-[100px] h-10"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </form>
        </div>
        <p className="text-blue-700">Forget Password</p>
        <p>
          Not registered? Write us on
          <a href="mailto:rohithanss@icloud.com">our E-mail</a>
        </p>
        <div>
          <span> Mars Pharmacy</span>
          <Link to="/">
            <p className="text-blue-800">Client Side</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
