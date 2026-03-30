import { Link, useParams } from "react-router-dom";
import "../ProductPage/ProductPage.css";

import useFetch from "../../hooks/useFetch";

function ProductPage() {
  const { id } = useParams();

  const productApi = `https://fakestoreapi.com/products/${id}`;
  const { data, isLoading } = useFetch(productApi);

  function setCategory() {
    if (data.category === "men's clothing") {
      return "mensClothing";
    } else if (data.category === "jewelery") {
      return "jewelery";
    } else if (data.category === "electronics") {
      return "electronics";
    } else if (data.category === "women's clothing") {
      return "womensClothing";
    }
  }

  return (
    <div className="page">
      <div className="path">
        <Link to="/" className="returnBtn">
          All products
        </Link>
        {!isLoading && data && (
          <p>
            › {data.category} › {data.title}
          </p>
        )}
      </div>
      <section className="productInfo">
        {isLoading && <p>Kraunasi...</p>}
        {!isLoading && data && (
          <div className="productInfoContainer">
            <div className="productInfoImgDiv">
              <img src={data.image} alt={`${data.title} image`} />
            </div>
            <div className="productDetailsContainer">
              <p className={`category ${setCategory()}`}>{data.category}</p>
              <h1>{data.title}</h1>
              <div className="ratingStroke">
                <p>
                  {data.rating.rate} <span>({data.rating.count})</span>
                </p>
                <p className="productCode">SKU: #FKST-000{data.id}</p>
              </div>
              <div className="priceContainer">
                <p>Price</p>
                <h2>${data.price}</h2>
              </div>
              <div className="descriptionContainer">
                <h3>Description</h3>
                <p>{data.description}</p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default ProductPage;
