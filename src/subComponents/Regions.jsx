import React from "react";
import { Link } from "react-router-dom";

const Regions = () => {
  return (
    <>
      <section id="regions">
       <h1>OUR REGIONS</h1>
       <p>Here’s a curated selection of stunning villas across South Asia—featuring beautiful escapes in diifernt parts of worlds :</p>
       <div className="region_container">
        <div className="card">
          <img src="/region1.jpg" alt="mountains" />
          <h2>Mountains</h2>
          <p><span>90</span>Properties</p>
        </div>

        <div className="card">
          <img src="/region2.jpg" alt="coastline" />
          <h2>Coastline</h2>
          <p><span>50</span>Properties</p>
        </div>
       </div>
      </section>
    </> 
    );
    };
    export default Regions;
