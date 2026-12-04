import Image from "next/image";
import "./style.css";
export default function Services() {
  return (
    <div className="container">
      <h1 className="h1">OUR SERVICES</h1>

      <div className="services">
        <div className="service_Card">
          <h2>Web Development</h2>
          <p>
            We offer professional web development services to create responsive
            and user-friendly websites tailored to your business needs.
          </p>
        </div>
        <div className="service_Card">
          <h2>Graphic Design</h2>
          <p>
            Our graphic design team can create visually appealing designs for
            your brand, including logos, brochures, and marketing materials.
          </p>{" "}
        </div>
      </div>
    </div>
  );
}
