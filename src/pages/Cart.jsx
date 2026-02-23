import Header from "../components/Header";
import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);

  return (
    <>
      <Header />
      <h2>Your Cart</h2>

      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      {items.length > 0 && (
        <Link to="/checkout">
          <button>Go To Checkout</button>
        </Link>
      )}
    </>
  );
};

export default Cart;