import React from "react";
import ImageGallery from "./components/ImageGallery";
import "./App.css";

function App() {
  return (
    <>
      <header className="site-header">
        <p className="eyebrow">DISCOVER • EXPLORE • ENJOY</p>
        <h1>Beautiful Image Gallery</h1>
        <p className="intro">
          A collection of beautiful places and moments from around the world.
        </p>
      </header>

      <main>
        <ImageGallery />
      </main>

      <footer className="site-footer">
        <p>Built with React components, props and map().</p>
      </footer>
    </>
  );
}

export default App;
