import React from "react";
import "./About.css";
import image from "../assets/image.avif"; // ✅ import it directly

function About() {
  const info = [
    {
      title: "Roi the Indian prince",
      description:
        "Roi is the most handsome and intelligent person ever. Every pixel of this card trembles from his aura.",
      image: image, // ✅ reference imported image
    },
  ];

  return (
    <div className="about-container">
      {info.map((item, index) => (
        <div key={index} className="card">
          <img src={item.image} alt={item.title} className="card-img" />
          <div className="card-content">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default About;
