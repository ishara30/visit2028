import React from "react";

const places = [
  {
    name: "Rara Lake",
    image:
      "https://highcampadventure.com/uploads/fullbanner/biggest-lake-of-nepal-rara-lake.webp",
  },
  {
    name: "Upper Mustang",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
  },
  {
    name: "Ilam Tea Gardens",
    image:
      "https://hikeontreks.com/wp-content/uploads/2022/02/Illam-Tour-Package.jpg",
  },
  {
    name: "Khaptad National Park",
    image:
      "https://himalayanconnections.com/wp-content/uploads/2021/01/khaptad-1.jpg",
  },
  {
    name: "Gosaikunda Lake",
    image:
      "https://www.discoveraltitude.com/uploads/img/gosaikunda-lake.webp",
  },
  {
    name: "Poon Hill",
    image:
      "https://res.klook.com/image/upload/w_1265,h_791,c_fill,q_85/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/odyki5n1a3sbhq6vjgft.webp",
  },
  {
    name: "Bandipur",
    image:
      "https://fulltimeexplorer.com/wp-content/uploads/2020/05/Bandipur-Nepal-Travel-Guide-4206.jpg",
  },
  {
    name: "Tsum Valley",
    image:
      "https://www.nestadventure.com/wp-content/uploads/2019/08/Tsum-Valley-Trek-in-Nepal.jpg",
  },
  {
    name: "Manang",
    image:
      "https://fis-api.nepalkameleonholidays.com/media/attachments/Manang-jeep-tour-package%20(2).JPG",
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