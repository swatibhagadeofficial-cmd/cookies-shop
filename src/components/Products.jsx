import ProductCard from "./ProductCard";
import "../styles/Products.css";

const cookies = [
  {
    id: 1,
    image: "/images/karelacookie.png",
    name: "Karela Cookie",
    price: 120,
    oldPrice: 150,
    badge: "-20%",
  },
  {
    id: 2,
    image: "/images/Nankhataicookie.png",
    name: "Nankhatai Cookie",
    price: 100,
    oldPrice: 120,
    badge: "NEW",
  },
  {
    id: 3,
    image: "/images/Rectanglecookie.png",
    name: "Rectangle Cookie",
    price: 140,
    oldPrice: 170,
    badge: "-15%",
  },
  {
    id: 4,
    image: "/images/smalltoast.png",
    name: "Small Toast",
    price: 160,
    oldPrice: 190,
    badge: "HOT",
  },
];

function Products() {
  return (
  <section className="products" id="products">

      <h2>Our Best Sellers</h2>

      <p>
        Freshly baked cookies and toast made with premium ingredients.
      </p>

      <div className="product-grid" id="products">
        {cookies.map((cookie) => (
          <ProductCard
            key={cookie.id}
            {...cookie}
          />
        ))}
      </div>

    </section>
  );
}

export default Products;