import Header from "../components/Header";
import ProductItem from "../components/ProductItem";
import useFetchProducts from "../features/products/useFetchProducts";
import { useSelector } from "react-redux";

const Home = () => {
  const { products, loading, error } = useFetchProducts();
  const searchTerm = useSelector((state) => state.cart.searchTerm);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header />
      <div className="grid">
        {filtered.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </>
  );
};

export default Home;