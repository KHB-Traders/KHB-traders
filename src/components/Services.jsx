import ServiceCard from "./ServiceCard";
import SectionHeading from "./SectionHeading";
import { FaBuilding, FaGlobeAsia, FaTools, FaHome } from "react-icons/fa";

function Services() {
  return (
    <section id="services" className="container py-5">
      <SectionHeading subtitle="OUR SERVICES" title="What We Offer" />

      <div className="row g-4">
        <ServiceCard
          icon={<FaBuilding className="text-warning" />}
          title="Construction"
        />

        <ServiceCard
          icon={<FaGlobeAsia className="text-warning" />}
          title="Import & Export"
        />

        <ServiceCard
          icon={<FaTools className="text-warning" />}
          title="Machinery Supply"
        />

        <ServiceCard
          icon={<FaHome className="text-warning" />}
          title="House Construction"
        />
      </div>
    </section>
  );
}

export default Services;
