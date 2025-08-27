"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import RecipesCard from "@/compunents/RecipesCard/RecipesCard";

export default function RecipesSearch() {
  const [query, setQuery] = useState("");
  const [allProducts, setAllProducts] = useState([]);   // كل المنتجات
  const [results, setResults] = useState([]);           // نتائج البحث

  // أول ما الكومبوننت يفتح → نجيب كل المنتجات
  useEffect(() => {
    async function fetchAll() {
      const res = await axios.get("https://dummyjson.com/recipes");
      setAllProducts(res.data.recipes);
      setResults(res.data.recipes); // نعرضهم في البداية
    }
    fetchAll();
  }, []);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) {
      // لو المستخدم مسح كلمة البحث → رجّع كل المنتجات
      setResults(allProducts);
      return;
    }

    const res = await axios.get(
      `https://dummyjson.com/recipes/search?q=${query}`
    );
    setResults(res.data.recipes);
  }

  return (
    <div className="my-30">
      <div className="container mx-auto space-y-5">
        <p className=" text-center text-gray-500 font-bold text-lg">
          Discover our diverse collection of recipes, each with its own unique flavors and ingredients.
        </p>

        <form onSubmit={handleSearch}>
          <input
            type="search"
            className="search form-control border-amber-600 px-10 py-3 focus:border-gray-900"
            placeholder="or search your favourite recipe...."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
      </div>

      <div className="container mx-auto mt-10 space-y-7">
        <p className="text-amber-600 font-bold text-2xl">Recipes:</p>
        <div className="allCard">
          {results.length > 0 ? (
            results.map((p) => <RecipesCard key={p.id} detalis={p} />)
          ) : (
            <p className="text-gray-500">No recipes found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

