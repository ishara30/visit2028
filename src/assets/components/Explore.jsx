import React from "react";


const exploreData = [
  {
    title: "Hidden Gem: Rara Lake",
    desc:
      "Rara Lake is the largest lake in Nepal, surrounded by peaceful forests and snow-capped mountains. It is known for its crystal-clear water and untouched natural beauty.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    title: "Culture: Newari Heritage",
    desc:
      "The Newar community preserves ancient architecture, festivals, and traditions in Kathmandu Valley. Their culture reflects deep history and artistic excellence.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    title: "Religion: Pashupatinath Temple",
    desc:
      "One of the most sacred Hindu temples in the world, located in Kathmandu. It represents faith, spirituality, and cultural unity of Nepal.",
    image:
      "https://images.unsplash.com/photo-1609921212029-bb5a2d4e1b7b",
  },
  {
    title: "Tradition: Dashain Festival",
    desc:
      "Dashain is the biggest festival of Nepal, symbolizing victory of good over evil. Families reunite, receive blessings, and celebrate together.",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2f5f4d3",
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