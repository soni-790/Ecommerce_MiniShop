import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productRes = await axios.get("https://dummyjson.com/products");
        setProducts(productRes.data.products);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-gradient-to-b from-background to-white min-h-screen">

      {!loading && <Hero products={products.slice(0, 5)} />}

      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center mb-12">
          <div className="h-[1px] flex-1 bg-primary/30"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-center px-6 text-secondary">
            ✨ Premium Collection
          </h2>
          <div className="h-[1px] flex-1 bg-primary/30"></div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
