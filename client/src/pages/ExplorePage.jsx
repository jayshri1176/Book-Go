import React from "react";
import "../pages/ExplorePage.css";

const destinations = [
  {
    title: "Tropical Paradise",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Mountain Adventure",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "City Lights",
    image: "https://images.unsplash.com/photo-1571951103752-53c15cad28e5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fENpdHklMjBMaWdodHN8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Desert Safari",
    image: "https://plus.unsplash.com/premium_photo-1661962542692-4fe7a4ad6b54?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGVzZXJ0JTIwU2FmYXJpfGVufDB8fDB8fHww",
  },
  {
    title: "Countryside Bliss",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Snowy Escape",
    image: "https://images.unsplash.com/photo-1708577953729-40c658172d31?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFNub3d5JTIwRXNjYXBlfGVufDB8fDB8fHww",
  },
];

const ExplorePage = () => {
  return (
    <div className="explore-page">
      <h1 className="explore-heading">Explore Destinations</h1>
      <div className="explore-grid">
        {destinations.map((dest, index) => (
          <div className="explore-card" key={index}>
            <img src={dest.image} alt={dest.title} className="explore-image" />
            <div className="explore-overlay">
              <h2 className="explore-title">{dest.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplorePage;
