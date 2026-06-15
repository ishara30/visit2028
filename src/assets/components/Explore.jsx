import React from "react";


const exploreData = [
  {
    title: "Hidden Gem: Rara Lake",
    desc:
      "Rara Lake is the largest lake in Nepal, surrounded by peaceful forests and snow-capped mountains. It is known for its crystal-clear water and untouched natural beauty.",
    image:
      "https://himalayansummit.com/_next/image?url=%2Fstorage%2Fphotos%2F2%2FRaaara.jpg&w=1200&q=75",
  },
  {
    title: "Culture: Newari Heritage",
    desc:
      "The Newar community preserves ancient architecture, festivals, and traditions in Kathmandu Valley. Their culture reflects deep history and artistic excellence.",
    image:
      "https://redreachhimalaya.com/wp-content/uploads/2024/02/Kumari-of-Kathmandu-e1708505430911-1024x648.jpg",
  },
  {
    title: "Religion: Pashupatinath Temple",
    desc:
      "One of the most sacred Hindu temples in the world, located in Kathmandu. It represents faith, spirituality, and cultural unity of Nepal.",
    image:
      "https://trade.ntb.gov.np/wp-content/uploads/2025/02/Pashupatinath-Temple_Om-Yadav-1024x678.jpg",
  },
  {
    title: "Tradition: Dashain Festival",
    desc:
      "Dashain is the biggest festival of Nepal, symbolizing victory of good over evil. Families reunite, receive blessings, and celebrate together.",
    image:
      "https://alpineecotrek.com/wp-content/uploads/2023/03/dashin-tika-alt.webp",
  },
];

const Explore = () => {
  return (
    <div className="explore">

      <div className="explore-hero">
        <h1>Explore Nepal</h1>
        <p>Hidden places, culture, religion, and traditions of Nepal</p>
      </div>

      <div className="explore-container">

        {exploreData.map((item, index) => (
          <div
            className={`explore-row ${
              index % 2 === 0 ? "row-normal" : "row-reverse"
            }`}
            key={index}
          >
            <div className="explore-text">
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>

            <div className="explore-image">
              <img src={item.image} alt={item.title} />
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Explore;