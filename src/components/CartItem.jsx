import { useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../features/cart/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="cartItem">
      <h4>{item.title}</h4>
      <p>₹ {item.price}</p>

      <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
      <span>{item.quantity}</span>
      <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>

      <button onClick={() => dispatch(removeFromCart(item.id))}>
        Remove
      </button>
    </div>
  );
};

export default CartItem;