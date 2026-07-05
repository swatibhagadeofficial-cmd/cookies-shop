import "../styles/Testimonials.css";

function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      text: "Best cookies I've ever tasted. Fresh and delicious!"
    },
    {
      name: "Priya Patel",
      text: "Excellent quality and fast delivery. Highly recommended."
    },
    {
      name: "Amit Verma",
      text: "Amazing toast and cream rolls. My family loves them."
    }
  ];

  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>

      <div className="testimonial-grid">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            <p>"{review.text}"</p>
            <h4>{review.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;