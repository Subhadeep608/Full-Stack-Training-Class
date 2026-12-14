function Gallery() {

    let styles = {
        display: "flex", 
        gap: "20px"
    }
  return (
    <div>
      <h2>Gallery</h2>

      <div style={styles}>
        <img src="/gallery/img1.webp" alt="image"/>
        <img src="/gallery/img2.webp" alt="image"/>
        <img src="/gallery/img3.webp" alt="image"/>
      </div>
    </div>
  );
}

export default Gallery;
