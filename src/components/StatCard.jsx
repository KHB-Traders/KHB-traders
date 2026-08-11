import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

function StatCard({ icon, number, title }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  return (
    <div className="col-md-6 col-lg-3 mb-4" ref={ref}>
      <div className="stat-card text-center p-4 rounded shadow h-100">

        <div className="mb-3">
          {icon}
        </div>

        <h2 className="fw-bold text-warning">

        {number}+

        </h2>

        <p className="text-white mb-0">
          {title}
        </p>

      </div>
    </div>
  );
}

export default StatCard;