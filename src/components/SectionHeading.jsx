function SectionHeading({ subtitle, title }) {
  return (
    <div className="text-center mb-5">
      <h5 className="text-warning fw-bold">
        {subtitle}
      </h5>

      <div
        className="mx-auto my-3"
        style={{
          width: "90px",
          height: "3px",
          backgroundColor: "#D4AF37",
          borderRadius: "10px",
        }}
      ></div>

      <h2 className="fw-bold">
        {title}
      </h2>
    </div>
  );
}

export default SectionHeading;