import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import { FaSignOutAlt } from 'react-icons/fa';
import { AuthContext } from './../Provider/AuthProvider';

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogOut = () => {
    logOut()
      .then(() => {})
      .catch((error) => {
        console.error(error);
      });
  };

  // ✅ Handle protected links
  const handleProtectedClick = (path) => {
    if (user) {
      navigate(path);
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-base-100 shadow">
      <div className="w-10/12 flex items-center justify-between py-4 mx-auto px-4">
        {/* Brand */}
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost normal-case text-2xl">HireSpark</Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/" className="btn btn-ghost btn-sm">Home</Link>
          <button onClick={() => handleProtectedClick('/add-task')} className="btn btn-ghost btn-sm">Add Task</button>
          <Link to="/browse-tasks" className="btn btn-ghost btn-sm">Browse Tasks</Link>
          <button onClick={() => handleProtectedClick('/my-tasks')} className="btn btn-ghost btn-sm">My Posted Tasks</button>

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

        {/* Mobile Menu */}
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
            <li><Link to="/">Home</Link></li>
            <li><button onClick={() => handleProtectedClick('/add-task')}>Add Task</button></li>
            <li><Link to="/browse-tasks">Browse Tasks</Link></li>
            <li><button onClick={() => handleProtectedClick('/my-tasks')}>My Posted Tasks</button></li>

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
    </div>
  );
};

export default Navbar;