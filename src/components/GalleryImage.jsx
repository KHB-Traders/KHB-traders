function GalleryImage({ image }) {
  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <img
        src={image}
        alt="Gallery"
        className="img-fluid rounded shadow gallery-image"
      />
    </div>
  );
}

export default GalleryImage;