import { FaLeaf, FaCookieBite, FaTruck, FaAward } from "react-icons/fa";
import "../styles/WhyChooseUs.css";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaLeaf />,
      title: "Fresh Ingredients",
      desc: "We use only the finest and freshest ingredients."
    },
    {
      icon: <FaCookieBite />,
      title: "Traditional Recipes",
      desc: "Authentic taste made using family recipes."
    },
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      desc: "Quick and secure delivery to your doorstep."
    },
    {
      icon: <FaAward />,
      title: "Premium Quality",
      desc: "Every product is carefully checked before delivery."
    }
  ];

  return (
    <section className="why" id="why">
      <h2>Why Choose Us</h2>
      <p>Experience freshness, quality, and tradition in every bite.</p>

      <div className="why-grid">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;