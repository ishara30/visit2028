import React from "react";

const places = [
  {
    name: "Rara Lake",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  },
  {
    name: "Upper Mustang",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
  },
  {
    name: "Ilam Tea Gardens",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    name: "Khaptad National Park",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  },
  {
    name: "Gosaikunda Lake",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    name: "Poon Hill",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963",
  },
  {
    name: "Bandipur",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
  },
  {
    name: "Tsum Valley",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
  },
];
const Gallery = () => {
  return (
    <div className="gallery-page">

      <div className="gallery-hero">
        <h1>Hidden Gems of Nepal</h1>
        <p>
          Explore breathtaking destinations beyond the usual tourist routes.
        </p>
      </div>

      <div className="gallery-container">
        {places.map((place, index) => (
          <div className="gallery-card" key={index}>
            <img src={place.image} alt={place.name} />
            <h3>{place.name}</h3>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Gallery;