import React from "react";
import { useParams } from "react-router-dom";
import { villas } from "../../villas";

const SingleVilla = () => {
  const { id } = useParams();
  const numericId = Number(id);
  const filterVilla = villas.filter((villa) => villa.id === numericId)[0];
  return (
    <>
    <section id="singleVilla" className="page">
      <div className="container">
        <h3>{filterVilla.name}</h3>

        <div className="images">
          <div className="villaImg">
            <img src={filterVilla.image} alt={filterVilla.name} />
          </div>

          <div className="otherImgs">
            <div>
              <img src="/landing.jpg" alt="landing" />
              <img src="/people.jpg" alt="people" />
            </div>

             <div>
              <img src="/people2.jpg" alt="people2" />
              <img src="/villa10.jpg" alt="villa" />
            </div>

          </div>
        </div>

        <h4>{filterVilla.location}</h4>
        <p>{filterVilla.bathrooms}Bathrooms / {filterVilla.bedrooms}Bedrooms / {filterVilla.guests}Guests / {filterVilla.squareMeter}Area</p>

         <div className="checkin_out">
          <h5>
            Check In: <span>9:00 AM</span>
          </h5>
          <h5>
            Check Out: <span>12:00 PM</span>
          </h5>
         </div>

         <div className="location">
          <h4>LOCATION</h4>
          <a href="https://maps.google.com/?q=Hotel+Name+City+State" target="_blank">
    📍 View on Google Maps
</a>
         </div>
      </div>

    </section>
    </>
  );
};
export default SingleVilla;