import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import style from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentTitle = useMemo(() => {
    const map = {
      "/": "HOME",
      "/about": "ABOUT",
      "/portfolio": "PORTFOLIO",
      "/contact": "CONTACT",
    };

    return map[pathname] || "NOT FOUND";
  }, [pathname]);

  return (
    <nav
      id="navbarz"
      className={`navbar navbar-expand-lg navbar-dark w-100 position-fixed z-3 ${
        style.bg
      } ${style.navbarBase} ${scrolled ? style.navbarScrolled : ""}`}
    >
      <div className="container d-flex align-items-center">
        <NavLink className="navbar-brand fs-2 fw-bolder text-white" to="/">
          START FRAMEWORK
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-4">
            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link text-white fw-bold ${style.link} ${
                    isActive ? style.activeLink : ""
                  }`
                }
              >
                ABOUT
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/portfolio"
                className={({ isActive }) =>
                  `nav-link text-white fw-bold ${style.link} ${
                    isActive ? style.activeLink : ""
                  }`
                }
              >
                PORTFOLIO
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-link text-white fw-bold ${style.link} ${
                    isActive ? style.activeLink : ""
                  }`
                }
              >
                CONTACT
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
