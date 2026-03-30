import "../ProductCard/ProductCard.css";
import { Link } from "react-router-dom";

function ProductCard({
  id,
  title,
  category,
  rating,
  ratingCount,
  price,
  image,
}) {
  function setCategory() {
    if (category === "men's clothing") {
      return "mensClothing";
    } else if (category === "jewelery") {
      return "jewelery";
    } else if (category === "electronics") {
      return "electronics";
    } else if (category === "women's clothing") {
      return "womensClothing";
    }
  }

  return (
    <div className="product">
      <Link to={`/product/${id}`}>
        <div className="productCardImg">
          <img src={image} alt={`${title} image`} />
        </div>
        <div className="productDetails">
          <p className={`productCategory ${setCategory()}`}>{category}</p>
          <h3>{title}</h3>
          <p className="productRating">
            {rating} <span>({ratingCount})</span>
          </p>
          <div className="priceStroke">
            <h2 className="productPrice">{price}</h2>
            <p className="detailsBtn">View Details</p>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default ProductCard;
