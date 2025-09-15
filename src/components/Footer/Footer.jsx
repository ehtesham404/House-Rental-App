import React from "react";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  return (
    <>
      <footer className={
        isHomePage ? "homepage_footer otherPage_footer" : "otherPage_footer"
      }>
        <div className="container">
          <h4>LUXURY RENTALS</h4>
          <p>Luxury Rental is your premier destination for high-end, fully-furnished villas and vacation homes. We specialize in offering exceptional properties for travelers, families, and professionals seeking comfort, privacy, and elegance.</p>
          <ul>
            <li><Link to={"/"}>Home</Link></li>
            <li><Link to={"/termandconditions"}>Terms And Conditions</Link></li>
            <li><Link to={"/contact"}>Contact</Link></li>
          </ul>
        </div>

        <div className="container">
          <h4>CONTACT US</h4>
          <p>+9568946000</p>
          <p>info@luxuryrentals.com</p>
        </div>
      </footer>
    </>
  );
};
export default Footer;