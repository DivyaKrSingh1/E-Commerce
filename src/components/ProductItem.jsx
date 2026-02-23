import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <img src={product.thumbnail} loading="lazy" />
      <h3>{product.title}</h3>
      <p>₹ {product.price}</p>

      <Link to={`/product/${product.id}`}>
        <button>View</button>
      </Link>

      <button onClick={() => dispatch(addToCart(product))}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductItem;