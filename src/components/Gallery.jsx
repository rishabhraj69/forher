import "./Gallery.css";
import { useState } from "react";

import kiss from "../assets/photos/kiss.png";
import photo1 from "../assets/photos/photo 1.jpg";
import photo2 from "../assets/photos/photo 2.jpg";

function Gallery() {
  const images = [kiss, photo1, photo2];

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="gallery">
      <h2>Our Gallery 📸</h2>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div
            className="gallery-card"
            key={index}
            onClick={() => setSelectedImage(img)}
          >
            <img src={img} alt={`memory-${index}`} />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="close-btn"
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>

          <img
            className="lightbox-img"
            src={selectedImage}
            alt="memory"
          />
        </div>
      )}
    </section>
  );
}

export default Gallery;