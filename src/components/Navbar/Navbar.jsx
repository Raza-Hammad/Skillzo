import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import newRequest from "../../utils/newRequest";
import "./Navbar.scss";

function Navbar() {
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  const { pathname } = useLocation();

  const isActive = () => {
    window.scrollY > 0 ? setActive(true) : setActive(false);
  };

  useEffect(() => {
    window.addEventListener("scroll", isActive);
    return () => {
      window.removeEventListener("scroll", isActive);
    };
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await newRequest.post("/auth/logout");
      localStorage.removeItem("currentUser");
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  // Keyboard accessibility for hamburger
  const handleHamburgerKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      setShow(!show);
    }
  };

  // Keyboard accessibility for user dropdown
  const handleUserKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      setOpen(!open);
    }
  };

  return (
    <div className={active || pathname !== "/" ? "navbar active" : "navbar"}>
      <div className="container">
        <div className="logo">
          <Link className="link" to="/">
            <span className="text">Skillzo</span>
          </Link>
          <span className="dot">.</span>
        </div>
        <div
          className="hamburger"
          onClick={() => setShow(!show)}
          tabIndex={0}
          aria-label="Open navigation menu"
          onKeyDown={handleHamburgerKeyDown}
        >
          <img src="/img/hamburger.png" alt="Open menu" />
        </div>
        <div className={`links ${show ? "show" : ""}`}>
          <span>Skillzo Business</span>
          <span>Explore</span>
          <span>English</span>
          {!currentUser?.isSeller && <span>Become a Seller</span>}
          {currentUser ? (
            <div
              className="user"
              onClick={() => setOpen(!open)}
              tabIndex={0}
              aria-label="Open user menu"
              onKeyDown={handleUserKeyDown}
            >
              <img
                src={currentUser.img || "/img/user.jpg"}
                alt={
                  currentUser?.username
                    ? `${currentUser.username} avatar`
                    : "User avatar"
                }
              />
              <span>{currentUser?.username}</span>
              {open && (
                <div className="options">
                  {currentUser.isSeller && (
                    <>
                      <Link className="link" to="/mygigs">
                        Gigs
                      </Link>
                      <Link className="link" to="/add">
                        Add New Gig
                      </Link>
                    </>
                  )}
                  <Link className="link" to="/orders">
                    Orders
                  </Link>
                  <Link className="link" to="/messages">
                    Messages
                  </Link>
                  <Link className="link" onClick={handleLogout}>
                    Logout
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="link">
                Sign in
              </Link>
              <Link className="link" to="/register">
                <button>Join</button>
              </Link>
            </>
          )}
        </div>
      </div>
      {(active || pathname !== "/") && (
        <>
          <hr />
          <nav className="menu" aria-label="Main categories">
            <Link
              className="link menuLink"
              to="/gigs?cat=Graphics%20%26%20Design"
            >
              Graphics & Design
            </Link>
            <Link
              className="link menuLink"
              to="/gigs?cat=Video%20%26%20Animation"
            >
              Video & Animation
            </Link>
            <Link
              className="link menuLink"
              to="/gigs?cat=Writing%20%26%20Translation"
            >
              Writing & Translation
            </Link>
            <Link className="link menuLink" to="/gigs?cat=AI%20Services">
              AI Services
            </Link>
            <Link
              className="link menuLink"
              to="/gigs?cat=Digital%20Marketing"
            >
              Digital Marketing
            </Link>
            <Link className="link menuLink" to="/gigs?cat=Music%20%26%20Audio">
              Music & Audio
            </Link>
            <Link className="link menuLink" to="/gigs?cat=Programming%20%26%20Tech">
              Programming & Tech
            </Link>
            <Link className="link menuLink" to="/gigs?cat=Business">
              Business
            </Link>
            <Link className="link menuLink" to="/gigs?cat=Lifestyle">
              Lifestyle
            </Link>
          </nav>
          <hr />
        </>
      )}
    </div>
  );
}

export default Navbar;
