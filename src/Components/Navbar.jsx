import React, { useContext } from 'react';
import { Link } from 'react-router';
import { FaSignOutAlt } from 'react-icons/fa';
import { AuthContext } from './../Provider/AuthProvider';

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then(() => {
        // Optional: toast message or redirect
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const navLinks = (
    <>
      <Link to="/" className="btn btn-ghost btn-sm">Home</Link>

      {user && (
        <>
          <Link to="/add-task" className="btn btn-ghost btn-sm">Add Task</Link>
          <Link to="/my-tasks" className="btn btn-ghost btn-sm">My Posted Tasks</Link>
        </>
      )}

      <Link to="/browse-tasks" className="btn btn-ghost btn-sm">Browse Tasks</Link>
    </>
  );

  return (
    <div className="navbar w-10/12 mx-auto shadow-md px-4">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost normal-case text-xl">HireSpark</Link>
      </div>

      <div className="hidden md:flex items-center gap-4">
        {navLinks}

        {!user ? (
          <>
            <Link to="/login" className="btn btn-outline btn-sm px-4">Login</Link>
            <Link to="/register" className="btn btn-success btn-sm text-white px-4">Sign up</Link>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <div className="tooltip tooltip-bottom" data-tip={user.displayName}>
              <img
                src={user.photoURL}
                alt="user"
                className="w-8 h-8 rounded-full ring ring-green-400"
              />
            </div>
            <button onClick={handleLogOut} className="btn btn-error btn-sm text-white">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        )}
      </div>

      {/* Mobile Dropdown */}
      <div className="dropdown dropdown-end md:hidden">
        <label tabIndex={0} className="btn btn-ghost btn-circle">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
            viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
        >
          {navLinks}

          {!user ? (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Sign up</Link></li>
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
              <li><button onClick={handleLogOut}>Logout</button></li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;