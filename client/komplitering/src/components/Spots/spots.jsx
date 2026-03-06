import "./spots.css";
import { useState, useEffect } from "react";

function Spots({ spotsData }) {
  return (
    <section className="spots">
      <div className="spots-grid">

        {spotsData.map((spot) => (
          <div className="spot" key={spot.id}>
            <img src={spot.image_url} alt={spot.title} />
            <p>{spot.title}</p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Spots;