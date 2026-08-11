import GalleryImage from "./GalleryImage";

function Gallery() {
  return (
    <section className="container py-5">

      <div className="text-center mb-5">

        <h5 className="text-warning fw-bold">
          OUR GALLERY
        </h5>

        <h2 className="fw-bold">
          Projects & Heavy Machinery
        </h2>

        <p className="text-secondary">
          A glimpse of our construction projects,
          imported machinery, and industrial equipment.
        </p>

      </div>

      <div className="row">

        {/* We'll add the images here */}

      </div>

    </section>
  );
}

export default Gallery;