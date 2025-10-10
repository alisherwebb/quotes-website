import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Mainlayout() {
  const [navbarHeight, setNavbarHeight] = useState(null);
  return (
    <>
      <Navbar setNavbarHeight={setNavbarHeight} />
      <main className="grow pb-10" style={{ paddingTop: `${navbarHeight}px` }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default Mainlayout;
