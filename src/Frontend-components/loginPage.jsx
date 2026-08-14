import { useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const [signupError, setSignupError] = useState(false);
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [loginError, setLoginError] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // --------------- Create Account ------
  const handleSignUp = async (e) => {
    e.preventDefault();

    const userData = {
      email: signupEmail,
      password: signupPassword,
    };
    console.log(userData);

    if (signupEmail === "" || signupPassword === "") {
      setSignupError(true);
      toast.error("Email and password are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signupEmail)) {
      setSignupError(true);
      toast.error("Please enter a valid email address");
      return;
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,20}$/;
    if (!passwordRegex.test(signupPassword)) {
      setSignupError(true);
      toast.error(
        "Password must be 8-20 characters and contain letters and numbers",
      );
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/user/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });
      const data = await response.json();

      if (data.status === "success") {
        toast.success(data.msg);
        localStorage.setItem("user_token", data.token);
        navigate("/home");
      }

      if (data.status === "fail") {
        toast.error(data.msg);
        setSignupError(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  //----------------login In / sign In ------------------
  const handleLogin = async (e) => {
    e.preventDefault();

    const loginUserData = {
      email: loginEmail,
      password: loginPassword,
    };
    console.log("Email:", loginEmail);
    console.log("Password:", loginPassword);

    if (!loginEmail || !loginPassword) {
      setLoginError(true);
      toast.error("Email and password are required");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginUserData),
      });

      const result = await response.json();

      console.log(result);

      if (result.status === "success") {
        toast.success(result.msg);
        localStorage.setItem("user_token", result.token);
        navigate("/home");
      }

      if (result.status === "fail") {
        toast.error(result.msg);
        setLoginError(true);
      }

      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };

  // output --------------->

  return (
    <div className="AccountPageContainer">
      <div className="LoginOuterContainer">
        <div className="createAccountDiv">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Create Account
          </h2>

          <form className="flex flex-col gap-5" onSubmit={handleSignUp}>
            <input
              value={signupEmail}
              onChange={(e) => {
                setSignupEmail(e.target.value);
                setSignupError(false);
              }}
              type="email"
              placeholder="Email Address"
              className={signupError ? "loginInput errorInput" : "loginInput"}
            />

            <input
              value={signupPassword}
              onChange={(e) => {
                setSignupPassword(e.target.value);
                setSignupError(false);
              }}
              type="password"
              placeholder="Password"
              className={signupError ? "loginInput errorInput" : "loginInput"}
            />

            <p className="text-sm text-gray-500">
              Password must be at least 8 characters and contain one letter and
              one number.
            </p>

            <button
              type="submit"
              className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Create Account
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-5">
            By creating an account, you agree to our Terms & Conditions and
            Privacy Policy.
          </p>
        </div>

        <div className="signInBox">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Sign In</h2>

          <form className="flex flex-col gap-5" onSubmit={handleLogin}>
            <div className="signInDiv">
              <input
                value={loginEmail}
                type="email"
                placeholder="Email Address"
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  setLoginError(false);
                }}
                className={loginError ? "loginInput errorInput" : "loginInput"}
              />

              <input
                value={loginPassword}
                type="password"
                placeholder="Password"
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  setLoginError(false);
                }}
                className={loginError ? "loginInput errorInput" : "loginInput"}
              />

              <p className="text-sm text-gray-500">
                Password must be at least 8 characters and contain one letter
                and one number.
              </p>
            </div>

            <div className="signupBtnDiv">
              <button type="submit" className="signInButton">
                Sign In
              </button>
            </div>
          </form>

          <button className="mt-5 text-blue-600 hover:underline font-medium">
            Forgot Password?
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
