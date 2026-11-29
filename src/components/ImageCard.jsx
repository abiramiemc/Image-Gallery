import React from "react";
function ImageCard({ image, title, description }) {
  return (
    <article className="image-card">
      <img src={image} alt={title} loading="lazy" />
      <div className="card-content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default ImageCard;
