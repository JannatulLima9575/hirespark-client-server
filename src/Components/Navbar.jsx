import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import ThemeToggle from "./ThemeToggle";
import { FaSignOutAlt } from "react-icons/fa";


const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogOut = () => {
    logout()
      .then(() => {})
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div className="sticky top-0 z-50 bg-base-100 shadow">
      <div className="w-10/12 flex items-center justify-between py-4 mx-auto px-4">
        <div className="flex-1">
          <Link to="/" className="font-bold text-2xl">
            HireSpark
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex gap-6 pr-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `btn-sm ${isActive ? "text-green-600 font-bold" : ""}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/add-task"
              className={({ isActive }) =>
                `btn-sm ${isActive ? "text-green-600 font-bold" : ""}`
              }
            >
              Add Task
            </NavLink>
            <NavLink
              to="/browse-tasks"
              className={({ isActive }) =>
                `btn-sm ${isActive ? "text-green-600 font-bold" : ""}`
              }
            >
              Browse Tasks
            </NavLink>
            <NavLink
              to="/my-posted-tasks"
              className={({ isActive }) =>
                `btn-sm ${isActive ? "text-green-600 font-bold" : ""}`
              }
            >
              My Posted Tasks
            </NavLink>
          </div>

          {!user ? (
            <div className="gap-4 items-center flex">
              <ThemeToggle />
              <Link
                to="/auth/login"
                className="btn rounded-4xl btn-md px-4 bg-green-400 hover:bg-green-500"
              >
                Login
              </Link>
              <Link
                to="/auth/register"
                className="btn rounded-4xl bg-green-400 btn-md px-4 hover:bg-green-500"
              >
                Sign up
              </Link>
            </div>
          ) : (
            <div className="dropdown dropdown-end">
            <ThemeToggle />
              <label tabIndex={0} className="btn ml-2 btn-ghost btn-circle avatar">
                <div className="w-8 rounded-full ring ring-green-400">
                  <img src={user.photoURL} alt="User Profile" />
                </div>
              </label>
              <ul
                tabIndex={0}
                className="mt-3 z-[1] p-4 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-72"
              >

                {/* User info */}
                <li className="flex flex-col items-center text-center p-2 border-b">
                  <img
                    src={user.photoURL}
                    alt="user"
                    className="w-12 h-12 px-1 rounded-full object-cover mb-2 ring ring-green-400"
                  />
                  <p className="font-semibold text-sm break-words max-w-[250px]">
                    {user.displayName}
                  </p>
                  <p className="text-sm text-gray-500 break-all max-w-[250px]">
                    {user.email}
                  </p>
                </li>

                {/* Logout button */}
                <li>
                  <button
                    onClick={handleLogOut}
                    className="btn btn-error btn-sm text-white w-1/2 mx-auto mt-2"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="dropdown dropdown-end md:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 gap-2 rounded-box w-52"
          >
            <li className="w-1/2 mx-auto">
              <ThemeToggle />
            </li>
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/add-task">Add Task</NavLink>
            </li>
            <li>
              <NavLink to="/browse-tasks">Browse Tasks</NavLink>
            </li>
            <li>
              <NavLink to="/my-posted-tasks">My Posted Tasks</NavLink>
            </li>

            {!user ? (
              <>
                <li>
                  <Link to="/auth/login">Login</Link>
                </li>
                <li>
                  <Link to="/auth/register">Sign up</Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <span className="flex items-center gap-2">
                    <img
                      src={user.photoURL}
                      alt="user"
                      className="w-6 h-6 rounded-full"
                    />
                    {user.displayName}
                  </span>
                </li>
                <li>
                  <button onClick={handleLogOut}>Logout</button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;