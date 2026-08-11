function ServiceCard({ icon, title }) {
  return (
    <div className="col-lg-3 col-md-6 mb-4">
      <div className="service-card text-center p-5 h-100">

        <div className="display-4 mb-4">
          {icon}
        </div>

        <h4 className="text-white fw-bold">
          {title}
        </h4>

      </div>
    </div>
  );
}

export default ServiceCard;