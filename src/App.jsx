import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductGrid from './components/ProductGrid';

const API_BASE_URL = "http://localhost:8082/api";

function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // 1. New Search State
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    fetch(`${API_BASE_URL}/categories`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load categories");
        return res.json();
      })
      .then((data) => setCategories(data))
      .catch((err) => console.error("Category Fetch Error:", err));
  }, []);


  useEffect(() => {
    setLoading(true);
    setError(null);

    let url = `${API_BASE_URL}/products`;
    if (selectedCategory) {
      url = `${API_BASE_URL}/products/category/${selectedCategory}`;
    }

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Could not connect to backend server");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [selectedCategory]);


  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-container">

      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="main-layout">
        <Sidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={(catId) => {
            setSelectedCategory(catId);
            setSearchQuery("");
          }}
        />

        <main>

          <ProductGrid
            products={filteredProducts}
            loading={loading}
            error={error}
          />
        </main>
      </div>
    </div>
  );
}

export default App;