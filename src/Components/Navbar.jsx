import React from 'react';

const Navbar = () => {
    return (
        <div className="navbar w-10/12 mx-auto shadow-md px-4">
      <div className="flex-1">
        <a className="btn btn-ghost normal-case text-xl">HireSpark</a>
      </div>

      <div className="hidden md:flex gap-4">
        <a className="btn btn-ghost btn-sm">Home</a>
        <a className="btn btn-ghost btn-sm">Add Task</a>
        <a className="btn btn-ghost btn-sm">Browse Tasks</a>
        <a className="btn btn-ghost btn-sm">My Posted Tasks</a>
        <a className="btn btn-success btn-sm text-white px-4">Sign up</a>
      </div>

      {/* Mobile Dropdown */}
      <div className="dropdown dropdown-end md:hidden">
        <label tabIndex={0} className="btn btn-ghost btn-circle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
        <ul
          tabIndex={0}
          className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
        >
          <li><a>Home</a></li>
          <li><a>Add Task</a></li>
          <li><a>Browse Tasks</a></li>
          <li><a>My Posted Tasks</a></li>
          <li><a className="text-green-600 font-medium">Sign up</a></li>
        </ul>
      </div>
    </div>
    );
};

export default Navbar;