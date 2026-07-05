import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2>Contact Us</h2>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Get In Touch</h3>

          <p>📍 Nagpur, Maharashtra</p>
          <p>📞 +91 9209311378</p>
          <p>📞 +91 901118055</p>
          <p>✉ virajfoods@gmail.com</p>
        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
          ></textarea>

          <button>
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;