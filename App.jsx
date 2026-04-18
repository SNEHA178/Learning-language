import React, { useEffect, useState } from "react";

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? stored : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, value);
  }, [key, value]);

  return [value, setValue];
}

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useLocalStorage("search", "");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    fetch("/products.json")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div style={{ background: "#121212", color: "white", minHeight: "100vh", textAlign: "center" }}>
      <h1>Grocery Product Search</h1>

      <div style={{ margin: "20px" }}>
        <input
          type="text"
          placeholder="Search product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        />
        <button onClick={() => setSearch("")}>Clear</button>
      </div>

      {filtered.length === 0 ? (
        <h2>No Results Found</h2>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
          padding: "20px"
        }}>
          {filtered.map(p => (
            <div key={p.id} style={{
              background: "#1e1e1e",
              padding: "15px",
              borderRadius: "10px",
              textAlign: "left"
            }}>
              <h3>{p.name}</h3>
              <p>Price: ₹{p.price}</p>
              <p>Category: {p.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;