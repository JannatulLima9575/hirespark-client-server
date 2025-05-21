import React, { useState, useContext } from "react";
import loginImage from "../assets/hero1.png";
import { AuthContext } from "../Provider/AuthProvider";
import { NavLink, useNavigate, useLocation } from "react-router";
import cancelIcon from "../assets/icons8-cancel.svg";
import { auth } from "../Firebase/Firebase.config";
import { sendPasswordResetEmail } from "firebase/auth";
import { toast } from "react-toastify";
import swal from "sweetalert";

const Login = () => {
  const { signIn, signInWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    signIn(email, password)
      .then(() => {
        swal("Successful!", "You have successfully logged in!", "success");
        navigate(from, { replace: true });
      })
      .catch(() => {
        swal("Failed!", "Login information is incorrect!", "error");
      });
  };

  const handleForgotPassword = () => {
    if (!email) {
      toast.warning("📧 Please enter the email address above!");
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.success("✅ Password reset link has been sent to email.");
      })
      .catch((error) => {
        toast.error(`❌ ${error.message}`);
      });
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle()
      .then(() => {
        toast.success("✅ Successfully logged in with Google!");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error(`❌ Google sign-in error: ${error.message}`);
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="flex flex-col mx-4 md:flex-row bg-white rounded-xl shadow-lg overflow-hidden max-w-5xl w-full">
        {/* Image Side */}
        <div className="hidden md:flex items-center justify-center bg-white p-8">
          <img
            src={loginImage}
            alt="Login Visual"
            className="w-full max-w-sm object-contain"
          />
        </div>

        {/* Form Side */}
        <div className="w-full md:w-1/2 p-8 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-blue-900 text-center">
              Log In
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1 text-sm text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div
                onClick={handleForgotPassword}
                className="text-right text-sm text-blue-600 hover:underline cursor-pointer"
              >
                Forgot password?
              </div>

              <button
                type="submit"
                className="btn bg-blue-600 text-white w-full hover:bg-blue-700"
              >
                Login
              </button>

              <div
                onClick={handleGoogleSignIn}
                className="btn bg-red-600 text-white w-full mt-4 hover:bg-red-700"
              >
                Login with Google
              </div>

              <p className="text-center text-sm text-gray-600 mt-4">
                New user?{" "}
                <NavLink
                  to="/auth/register"
                  className="text-blue-700 hover:underline"
                >
                  Register
                </NavLink>
              </p>
            </form>
          </div>
        </div>

        {/* Cancel Button */}
        <div className="flex h-5 w-5 pt-3 rounded-4xl items-center md:justify-end md:ml-10 pb-5 pl-1">
          <NavLink to="/">
            <img src={cancelIcon} className="md:w-5 md:h-5" />
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Login;
