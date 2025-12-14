import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === "/about") document.title = "About";
    else if (pathname === "/portfolio") document.title = "Portfolio ";
    else if (pathname === "/contact") document.title = "Contact";
    else document.title = "Start Framework";
  }, [pathname]);

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
