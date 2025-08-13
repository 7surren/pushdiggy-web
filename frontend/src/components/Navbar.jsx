import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from "../assets/logo/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const handleHomeClick = () => {
    navigate('/home');
    setIsOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const publicLinks = [
    { to: '/home', label: 'Home', onClick: handleHomeClick },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' }
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-gradient-to-r from-[#3E206D] via-[#2E1A4C] to-[#1E1033] shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
         <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
  {/* Logo Frame */}
  <div className="p-1 bg-white rounded-lg shadow-md">
    <img
      src={logo}
      alt="Logo"
      className="h-8 w-8 object-contain rounded-md"
    />
  </div>

  {/* Brand Name */}
  <div className="px-2 py-1 bg-white/10 backdrop-blur-sm rounded-md">
    <span className="text-xl font-serif font-semibold text-white tracking-wide">
      PUSH DIGGY
    </span>
  </div>
</Link>



          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {publicLinks.map((link) =>
              link.onClick ? (
                <button
                  key={link.to}
                  onClick={link.onClick}
                  className={`transition duration-200 font-medium ${
                    isActive(link.to)
                      ? 'text-[#CABFFD]'
                      : 'text-white hover:text-[#CABFFD]'
                  }`}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`transition duration-200 font-medium ${
                    isActive(link.to)
                      ? 'text-[#CABFFD]'
                      : 'text-white hover:text-[#CABFFD]'
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link
                  to={user?.role === 'admin' ? '/admin-dashboard' : '/client-dashboard'}
                  className="text-white hover:text-[#CABFFD] transition duration-200"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-pink-300 hover:text-pink-500 transition duration-200"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-[#E0E0E0] text-[#3E206D] px-4 py-2 rounded-lg font-semibold hover:bg-white hover:shadow-md transition duration-200"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#CABFFD] focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-[#1E1033] border-t border-[#3E206D]">
              {publicLinks.map((link) =>
                link.onClick ? (
                  <button
                    key={link.to}
                    onClick={() => {
                      link.onClick();
                      closeMenu();
                    }}
                    className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                      isActive(link.to)
                        ? 'text-[#CABFFD] bg-[#2E1A4C]'
                        : 'text-white hover:text-[#CABFFD] hover:bg-[#302046]'
                    }`}
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={closeMenu}
                    className={`block px-3 py-2 rounded-md text-base font-medium ${
                      isActive(link.to)
                        ? 'text-[#CABFFD] bg-[#2E1A4C]'
                        : 'text-white hover:text-[#CABFFD] hover:bg-[#302046]'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}

              {isAuthenticated ? (
                <div className="pt-4 border-t border-[#3E206D]">
                  <Link
                    to={user?.role === 'admin' ? '/admin-dashboard' : '/client-dashboard'}
                    onClick={closeMenu}
                    className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-[#CABFFD] hover:bg-[#302046]"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-pink-300 hover:text-pink-500 hover:bg-pink-900"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-[#3E206D]">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="block px-3 py-2 rounded-md text-base font-semibold bg-[#E0E0E0] text-[#3E206D] hover:bg-white hover:shadow-md transition"
                  >
                    Login
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
