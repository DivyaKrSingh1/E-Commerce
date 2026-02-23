import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <>
      <Header />
      <div className="detail">
        <img src={product.thumbnail} loading="lazy" />
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3>₹ {product.price}</h3>
      </div>
    </>
  );
};

export default ProductDetail;