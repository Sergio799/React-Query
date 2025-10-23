import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

// ✅ custom hook
function useCustomQuery(urlPath) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(false);

        const response = await axios.get(urlPath);
        console.log(response.data);
        setProducts(response.data);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [urlPath]);

  return [products, error, loading];
}

// ✅ main component
function App() {
  const [products, error, loading] = useCustomQuery("/api/products");

  return (
    <>
      <h1>Nallapareddy</h1>
      <h2>Software Engineer</h2>
      {loading && <h1>Loading...</h1>}
      {error && <h1>Something went wrong</h1>}

      <h3>Number of Products are: {products.length}</h3>
    </>
  );
}

export default App;
