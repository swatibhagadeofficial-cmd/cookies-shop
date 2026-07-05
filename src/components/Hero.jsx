import { motion } from "framer-motion";
import "../styles/Hero.css";
import heroImage from "../assets/images/hero-cookie.png";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Freshly Baked
          <span> Cookies </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
         Premium Cookies, Crispy Toast & Delightful Cream Rolls
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button className="shop-btn"
           onClick={() =>
    document.getElementById("products").scrollIntoView({
      behavior: "smooth",
    })
  }
>Shop Now</button>
          <button className="explore-btn">Explore Products</button>
        </motion.div>

      </div>

      <motion.div
        className="hero-image" 
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img src={heroImage} alt="Cookies" />
      </motion.div>

    </section>
  );
}

export default Hero;