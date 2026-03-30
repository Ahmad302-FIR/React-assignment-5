import Counter from "./components/Counter";
import ProductLike from "./components/ProductLike";

function App() {
  return (
    <div>
      <h1>React Assignment #5</h1>

      {/* Counter Section */}
      <Counter />

      {/* Product Like Section */}
      <h2>Products</h2>

      <ProductLike name="Laptop" />
      <ProductLike name="Phone" />
      <ProductLike name="Headphones" />
    </div>
  );
}

export default App;