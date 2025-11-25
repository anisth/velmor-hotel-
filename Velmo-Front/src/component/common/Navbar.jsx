import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import ApiService from '../../service/ApiService';

const Navbar = () => {
  const isAuthenticated = ApiService.isAuthenticated();
  const isAdmin = ApiService.isAdmin();
  const isUser = ApiService.isUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    const isLogout = window.confirm('Are you sure you want to logout this user?');
    if (isLogout) {
      ApiService.logout();
      navigate('/home');
    }
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'text-yellow-400 border-b-2 border-yellow-400'
      : 'text-white hover:text-yellow-300';

  return (
    <nav className="bg-gray-800 px-4 py-3 flex items-center justify-between shadow-md">
      <div className="text-white font-bold text-xl">
        <NavLink to="/home" className="hover:text-yellow-400">Phegon Hotel</NavLink>
      </div>
      <ul className="flex space-x-4 text-sm md:text-base">
        <li><NavLink to="/home" className={navLinkClass}>Home</NavLink></li>
        <li><NavLink to="/rooms" className={navLinkClass}>Rooms</NavLink></li>
        <li><NavLink to="/find-booking" className={navLinkClass}>Find Booking</NavLink></li>

        {isUser && (
          <li><NavLink to="/profile" className={navLinkClass}>Profile</NavLink></li>
        )}
        {isAdmin && (
          <li><NavLink to="/admin" className={navLinkClass}>Admin</NavLink></li>
        )}

        {!isAuthenticated && (
          <>
            <li><NavLink to="/login" className={navLinkClass}>Login</NavLink></li>
            <li><NavLink to="/register" className={navLinkClass}>Register</NavLink></li>
          </>
        )}

        {isAuthenticated && (
          <li
            onClick={handleLogout}
            className="cursor-pointer text-white hover:text-red-400"
          >
            Logout
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
