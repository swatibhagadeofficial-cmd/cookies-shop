import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-image">
          <img src="/images/about.jpg" alt="About Us" />
        </div>

        <div className="about-content">
          <h2>About Us</h2>

          <p>
            We are passionate about creating premium quality cookies,
            toast, cream rolls  using traditional recipes
            and the finest ingredients.
          </p>

          <p>
            Every product is freshly prepared with care to bring
            delicious taste and exceptional quality to every customer.
          </p>

          <button>Read More</button>
        </div>

      </div>
    </section>
  );
}

export default About;