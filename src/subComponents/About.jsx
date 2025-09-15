import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      <section id="aboutUs_Mini">
        <div className="first_container">
          <div className="content">
            <h1>ABOUT US</h1>
            <p>Our company was founded in 2010 by a group of passionate individuals who wanted</p>
            <p>
              to make a difference in the world. We started with a small team and a big dream.
            </p>
            <p>
              We have since grown into a global organization with a presence in over 100 countries.
            </p>
            <p>
              Our mission is to provide innovative solutions that make a positive impact on people's lives.
            </p>
          </div>
          <button>We strive to offer you the best possible home to stay!
          </button>
        </div>

        <div className="second_container">
          <div className="image_1">
            <img src="/people.jpg" alt="people" />
          </div>

          <div className="image_2">
            <img src="/people2.jpg" alt="people2" />
          </div>
        </div>
      </section>
    </>
  );
};
export default About;