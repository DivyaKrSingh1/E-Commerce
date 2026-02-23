import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../features/cart/cartSlice";

const Header = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <header className="header">
      <Link to="/">ShoppyGlobe</Link>

      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
      />

      <Link to="/cart">
        Cart ({cartItems.length})
      </Link>
    </header>
  );
};

export default Header;