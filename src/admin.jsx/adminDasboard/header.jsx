import { useState } from "react";
import { useNavigate } from "react-router-dom";
const HeaderOfAdmin = () => {
  const [admins, setAdmins] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  // const SubmitDataHandle = admins === ""  ? 




  const navigate = useNavigate();

  const handleAdminLogOut = (e) => {
    e.preventDefault();
    localStorage.removeItem("admin_token");
    navigate("login");
  };

  return (
    <header className="flex items-center justify-between bg-white px-6 py-3 shadow-md">
      <div className="flex items-center gap-3">
        <img
          className="h-12 w-12 object-contain"
          src="https://i.ibb.co/BGP5CcH/KARS.png"
          alt="KARS Logo"
        />

        <h2 className="text-2xl font-bold text-red-600">KARS STOCK</h2>
      </div>

      <div className="flex flex-1 items-center justify-center gap-3 px-10">
        <input
          type="text"
          placeholder="Search Orders..."
          value={admins}
          onChange={(e) => setAdmins(e.target.value)}
          className="w-full max-w-xl rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-red-500"
        />

        <button
          className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
        >
          Search
        </button>
      </div>

      <div className="relative">
        <div
          onClick={() => setShowProfile(!showProfile)}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-red-600 text-xl text-white font-bold"
        >
          S
        </div>

        {showProfile && (
          <div className="absolute right-0 mt-3 w-44 rounded-lg border bg-white shadow-lg">
            <button className="block w-full px-4 py-3 text-left hover:bg-gray-100">
              Edit Profile
            </button>

            <button
              className="block w-full px-4 py-3 text-left text-red-600 hover:bg-gray-100"
              onClick={handleAdminLogOut}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default HeaderOfAdmin;
