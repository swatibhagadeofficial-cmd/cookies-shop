import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import "../styles/ProductCard.css";

function ProductCard({
  image,
  name,
  price,
  oldPrice,
  badge,
}) {
  return (
    <div className="product-card">

      <span className="badge">{badge}</span>

      <button className="wishlist"
      onClick={() => alert("Added to Wishlist")}>
        <FaHeart />
      </button>

      <div className="product-image">
        <img src={image} alt={name} />
      </div>

      <div className="rating">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </div>

      <h3>{name}</h3>

      <div className="price">
        <span className="new-price">₹{price}</span>

        <span className="old-price">
          ₹{oldPrice}
        </span>
      </div>

      <button className="cart-btn" 
       onClick={() => alert("Product Added to Cart")}>
        <FaShoppingCart />
        
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;