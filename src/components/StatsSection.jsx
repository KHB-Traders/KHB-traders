import { FaBuilding, FaSmile, FaGlobeAsia, FaTruck } from "react-icons/fa";
import StatCard from "./StatCard";
import SectionHeading from "./SectionHeading";

function StatsSection() {
  return (
    <section id="achievements" className="container py-5">
      <SectionHeading
  subtitle="OUR ACHIEVEMENTS"
  title="Numbers That Speak For Us"
/>

      <div className="row">
        <StatCard
          icon={<FaBuilding size={55} className="text-warning" />}
          number={10}
          title="Years Experience"
        />

        <StatCard
          icon={<FaSmile size={55} className="text-warning" />}
          number={500}
          title="Happy Clients"
        />

        <StatCard
          icon={<FaGlobeAsia size={55} className="text-warning" />}
          number={5}
          title="Countries Served"
        />

        <StatCard
          icon={<FaTruck size={55} className="text-warning" />}
          number={1000}
          title="Machines Imported"
        />
      </div>
    </section>
  );
}

export default StatsSection;
