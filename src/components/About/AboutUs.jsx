import React from "react";
import { Link } from "react-router-dom";
import About from "../../subComponents/About";

const AboutUs = () => {
  return (
    <>
    <section id="aboutPage" className="page">
      <div className="container">
        <img src="/about.jpg" alt="about" />
        <div className="content">
          <h3> Your Peace of Mind, Our Priority!</h3>
          <p>Our mission is to provide you with the best possible experience, ensuring your peace of mind and satisfaction with our services.</p>
          <p>Our team of experts is dedicated to delivering exceptional results, tailored to your unique needs and preferences.
            </p>
            <p>
              We strive to build long-lasting relationships with our clients, based on trust, respect, and open communication.
            </p>
        </div>
      </div>

      <About/>
    </section>
    </>
    );  
    };
    export default AboutUs; 

