import "../HomePage/HomePage.css";

import useFetch from "../../hooks/useFetch";

import Header from "../../components/Header/Header";
import ProductCard from "../../components/ProductCard/ProductCard";

function HomePage() {
  const productsApi = "https://fakestoreapi.com/products";
  const { data, isLoading } = useFetch(productsApi);

  return (
    <div className="page">
      <Header />
      <section className="productsList">
        {isLoading && <p>Kraunasi...</p>}
        {!isLoading &&
          data.length &&
          data.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              category={product.category}
              rating={product.rating.rate}
              ratingCount={product.rating.count}
              price={`$${product.price}`}
              image={product.image}
            />
          ))}
      </section>
    </div>
  );
}

export default HomePage;
