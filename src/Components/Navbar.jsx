import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import ThemeToggle from "./ThemeToggle";
import { FaSignOutAlt } from "react-icons/fa";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogOut = () => {
    logout().catch(console.error);
  };

  return (
    <div
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "shadow border-b border-base-300 dark:border-gray-700" : ""
      } bg-base-100 dark:bg-gray-900`}
    >
      <div className=" max-w-7xl mx-auto flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex-1">
          <Link
            to="/"
            className="font-bold text-2xl text-base-content dark:text-white"
          >
            HireSpark
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex gap-6 pr-6">
            {["/", "/add-task", "/browse-tasks", "/my-posted-tasks"].map(
              (path, i) => {
                const name = [
                  "Home",
                  "Add Task",
                  "Browse Tasks",
                  "My Posted Tasks",
                ][i];
                return (
                  <NavLink
                    key={path}
                    to={path}
                    className={({ isActive }) =>
                      `btn-sm ${
                        isActive
                          ? "text-green-600 font-bold dark:text-green-400"
                          : "text-base-content dark:text-gray-200"
                      }`
                    }
                  >
                    {name}
                  </NavLink>
                );
              }
            )}
          </div>

          {/* Auth buttons OR Profile */}
          {!user ? (
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link
                to="/auth/login"
                className="btn rounded-4xl btn-md px-4 bg-green-400 hover:bg-green-500 dark:bg-green-600 dark:hover:bg-green-500"
              >
                Login
              </Link>
              <Link
                to="/auth/register"
                className="btn rounded-4xl btn-md px-4 bg-green-400 hover:bg-green-500 dark:bg-green-600 dark:hover:bg-green-500"
              >
                Sign up
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <div className="dropdown dropdown-end">
                <label
                  tabIndex={0}
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-8 rounded-full ring ring-green-400 dark:ring-green-500">
                    <img src={user.photoURL} alt="User Profile" />
                  </div>
                </label>
                <ul
                  tabIndex={0}
                  className="mt-3 z-[1] p-4 shadow menu menu-sm dropdown-content bg-base-100 dark:bg-gray-800 rounded-box w-72"
                >
                  <li className="flex flex-col items-center text-center p-2 border-b border-gray-200 dark:border-gray-700">
                    <img
                      src={user.photoURL}
                      alt="user"
                      className="w-12 h-12 px-1 rounded-full object-cover mb-2 ring ring-green-400 dark:ring-green-500"
                    />
                    <p className="font-semibold text-sm break-words max-w-[250px] text-base-content dark:text-white">
                      {user.displayName}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-300 break-all max-w-[250px]">
                      {user.email}
                    </p>
                  </li>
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
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="dropdown dropdown-end md:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-base-content dark:text-white"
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
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 dark:bg-gray-800 gap-2 rounded-box w-52"
          >
            <li className="w-1/2 mx-auto">
              <ThemeToggle />
            </li>
            {["/", "/add-task", "/browse-tasks", "/my-posted-tasks"].map(
              (path, i) => {
                const name = [
                  "Home",
                  "Add Task",
                  "Browse Tasks",
                  "My Posted Tasks",
                ][i];
                return (
                  <li key={path}>
                    <NavLink
                      to={path}
                      className="text-base-content dark:text-gray-200"
                    >
                      {name}
                    </NavLink>
                  </li>
                );
              }
            )}
            {!user ? (
              <>
                <li>
                  <Link
                    to="/auth/login"
                    className="text-base-content dark:text-gray-200"
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/auth/register"
                    className="text-base-content dark:text-gray-200"
                  >
                    Sign up
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <span className="flex items-center gap-2 text-base-content dark:text-white">
                    <img
                      src={user.photoURL}
                      alt="user"
                      className="w-6 h-6 rounded-full"
                    />
                    {user.displayName}
                  </span>
                </li>
                <li>
                  <button
                    onClick={handleLogOut}
                    className="text-base-content dark:text-white"
                  >
                    Logout
                  </button>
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