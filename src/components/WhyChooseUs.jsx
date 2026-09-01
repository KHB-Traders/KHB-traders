import { FaHandshake, FaGlobeAsia, FaTruck, FaShieldAlt } from "react-icons/fa";

import FeatureCard from "./FeatureCard";
import SectionHeading from "./SectionHeading";

function WhyChooseUs() {
  return (
    <section id="why-us" className="container py-5">
      <SectionHeading
        subtitle="WHY CHOOSE US"
        title="Why Businesses Trust KHB Traders PVT LTD"
      />

      <div className="row g-4">
        <FeatureCard
          icon={<FaHandshake size={60} className="text-warning" />}
          title="Trusted Partner"
        />

        <FeatureCard
          icon={<FaGlobeAsia size={60} className="text-warning" />}
          title="Global Network"
        />

        <FeatureCard
          icon={<FaTruck size={60} className="text-warning" />}
          title="On-Time Delivery"
        />

        <FeatureCard
          icon={<FaShieldAlt size={60} className="text-warning" />}
          title="Quality Assurance"
        />
      </div>
    </section>
  );
}

export default WhyChooseUs;
