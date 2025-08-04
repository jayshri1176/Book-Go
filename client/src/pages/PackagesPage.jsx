import React from 'react';
import './PackagesPage.css';
import { useNavigate } from 'react-router-dom';

const packages = [
  {
    title: 'Romantic Paris',
    description: 'Enjoy a romantic getaway in the city of love.',
    price: '$1,299',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
  },
  {
    title: 'Bali Retreat',
    description: 'Relax and rejuvenate in a tropical paradise.',
    price: '$999',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
  },
  {
    title: 'Swiss Alps Adventure',
    description: 'Experience thrilling adventures in the snowy Alps.',
    price: '$1,499',
    image: 'https://images.unsplash.com/photo-1696176541417-394884b312db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFN3aXNzJTIwQWxwcyUyMEFkdmVudHVyZXxlbnwwfHwwfHx8MA%3D%3D',
  },
];

const PackagesPage = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/register');
  };

  return (
    <div className="packages-page">
      <h1 className="packages-title">Explore Our Travel Packages</h1>
      <div className="packages-container">
        {packages.map((pkg, index) => (
          <div className="package-card" key={index}>
            <img src={pkg.image} alt={pkg.title} className="package-image" />
            <div className="package-details">
              <h2>{pkg.title}</h2>
              <p>{pkg.description}</p>
              <span className="package-price">{pkg.price}</span>
              <button className="book-button" onClick={handleBookNow}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PackagesPage;
