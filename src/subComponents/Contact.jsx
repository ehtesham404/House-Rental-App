import React from "react";
import { RiFacebookBoxLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const Contact
= () => {
  return (
    <section id="contact_Mini">
      <div className="super_container">
        <div className="container_1">
          <h3>Let's Connect</h3>
          <div>
            <p>Phone</p>
            <span>9916539843</span>
          </div>

          <div>
            <p>Email</p>
            <span>info@yourdomain.com</span>
          </div>

          <div>
            <p>Address</p>
            <span>123, ABC Street, XYZ City, India</span>
          </div>

          <ul>
            <Link to={'/'} target="_blank"><RiFacebookBoxLine/></Link>
            <Link to={'/'} target="_blank"><RiFacebookBoxLine/></Link>
            <Link to={'/'} target="_blank"><RiFacebookBoxLine/></Link>
          </ul>
        </div>

        <div className="container_2">
          <h3>Get in Touch</h3>
          <form>
            <div>
            <input type="text" placeholder="Name"/>
            <input type="email" placeholder="Email"/>
            </div>
            <textarea rows="4" placeholder="Your Message..."></textarea>
            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    </section>
    );  
    };  
    export default Contact;