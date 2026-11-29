import React from "react";
import ImageCard from "./ImageCard";

const images = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    title: "Beautiful Nature",
    description: "Enjoy the beauty of green mountains and peaceful landscapes."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
    title: "Tropical Beach",
    description: "Relax beside the ocean and listen to the gentle waves."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    title: "Mountain Escape",
    description: "Discover breathtaking views surrounded by mountains."
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
    title: "Green Forest",
    description: "Explore the calm and refreshing beauty of the forest."
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900",
    title: "Ocean Waves",
    description: "Watch the waves roll in along a beautiful coastline."
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
    title: "Golden Sunrise",
    description: "Start the day with a warm and peaceful sunrise."
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    title: "Snow Mountains",
    description: "Experience the beauty of snow-covered mountain peaks."
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=900",
    title: "Green Valley",
    description: "Enjoy the peaceful scenery of a beautiful green valley."
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=900",
    title: "Deep Forest",
    description: "Explore the magical beauty of a green forest."
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900",
    title: "Starry Night",
    description: "Admire the stars shining above the mountains."
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
    title: "Lake View",
    description: "Discover a beautiful lake surrounded by mountains."
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",
    title: "Wildlife",
    description: "Explore wildlife in its natural environment."
  },
  {
    id: 13,
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
    title: "Night Sky",
    description: "Enjoy a spectacular view of the night sky."
  },
  {
    id: 14,
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=900",
    title: "Mountain Lake",
    description: "A peaceful lake surrounded by beautiful nature."
  },
  {
    id: 15,
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=900",
    title: "Travel Adventure",
    description: "Discover beautiful destinations around the world."
  },
  {
    id: 16,
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900",
    title: "Blue Ocean",
    description: "Enjoy the relaxing waves of the blue ocean."
  },
  {
    id: 17,
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900",
    title: "Modern Architecture",
    description: "Explore impressive modern architectural designs."
  },
  {
    id: 18,
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
    title: "Golden Sunrise",
    description: "Welcome the morning with a beautiful golden sunrise."
  }

];

function ImageGallery() {
  return (
    <>
      <section className="gallery-section" aria-label="Image gallery">
        <div className="gallery-heading">
          <h2>Explore the Gallery</h2>
          <p>{images.length} beautiful images</p>
        </div>

        <div className="gallery-grid">
          {images.map((item) => (
            <ImageCard
              key={item.id}
              image={item.image}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default ImageGallery;
