import Header from "../components/Header";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items);

  const handleOrder = () => {
    alert("Order placed");
    dispatch(clearCart());
    navigate("/");
  };

  return (
    <>
      <Header />
      <h2>Checkout</h2>

      <form>
        <input placeholder="Name" required />
        <input placeholder="Address" required />
      </form>

      <h3>Order Summary:</h3>
      {items.map((item) => (
        <p key={item.id}>
          {item.title} x {item.quantity}
        </p>
      ))}

      <button onClick={handleOrder}>Place Order</button>
    </>
  );
};

export default Checkout;