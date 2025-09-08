import React, { useState } from "react";
import "./gallery.css";

const Galleryimages = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const images = [
    "https://wallup.net/wp-content/uploads/2019/09/841798-lamborghini-aventador-super-veloce-cars-supercars-red.jpg",
    "http://cdn.wallpapersafari.com/51/13/5OcUPQ.jpg",
    "https://www.pixelstalk.net/wp-content/uploads/2016/09/Cars-Full-HD-Free-Download-Wallpapers.jpg",
    "https://tse3.mm.bing.net/th?id=OIP.pqzGEVmeHkaObs7SySowYQHaEo&pid=Api&P=0&h=180",
    "https://tse3.mm.bing.net/th?id=OIP.4OUfx4_c0G5tAFo8NM6R_AHaEK&pid=Api&P=0&h=180",

    "https://tse2.mm.bing.net/th?id=OIP.F0igXx5A-RZLlBMEosisnwHaEK&pid=Api&P=0&h=180"
  ];

  return (
    <div className="gallery-container">
      <div className="gallery-grid">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Image ${index + 1}`}
            className="gallery-item"
            onClick={() => setSelectedImage(image)}
          />
        ))}
      </div>

      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Full size" className="modal-image" />
        </div>
      )}
    </div>
  );
};

export default Galleryimages;
