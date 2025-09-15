import React from 'react';
import { Link } from 'react-router-dom';
import { RiFacebookBoxLine } from 'react-icons/ri';

const Contact = () => {

  return (
    <>
      <section id='contact'>
        <h1>CONTACT US</h1>
        <p>
          We’re here to help make your stay perfect. Reach out anytime:
        </p>
        <p>
          For bookings, inquiries, or special requests, contact Hotel Name at +91-XXXXXXXXXX or reservations@hotelname.com. We’re available 24/7 to assist you and make your stay exceptional.
        </p>

        <div className="container">
          <img src="/about.jpg" alt="about" />

          <div className="content">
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
              <Link to={'/'} target="_blank"><RiFacebookBoxLine /></Link>
              <Link to={'/'} target="_blank"><RiFacebookBoxLine /></Link>
              <Link to={'/'} target="_blank"><RiFacebookBoxLine /></Link>
            </ul>
          </div>
        </div>
      </section>
    </>

  )
};

export default Contact;