
import { useState, useEffect } from "react";
import { items as initialItems } from "./data.js";
import Header from "./components/Header.jsx";
import "./App.css";

import { Routes, Route } from "react-router";
import Home from "./views/Home.jsx";
import About from "./views/About.jsx";
import AddItem from "./views/AddItem.jsx";

function App() {

  // Store the entire deck collection
  const [items, setItems] = useState(initialItems);

  // Store favorite item IDs
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("favoriteDecks") || "[]"
      );
    } catch {
      return [];
    }
  });

  // Store selected filter
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem(
      "favoriteDecks",
      JSON.stringify(favoriteIds)
    );
  }, [favoriteIds]);

  // Toggle favorites
  function toggleFavorite(id) {
    setFavoriteIds(previousFavorites => {
      if (previousFavorites.includes(id)) {
        return previousFavorites.filter(
          favoriteId => favoriteId !== id
        );
      }

      return [...previousFavorites, id];
    });
  }

  // Add a new deck to the collection
  function addItem(newItem) {
    setItems(previousItems => [
      ...previousItems,
      newItem
    ]);
  }

  // Derive displayed items from collection and filter
  const filteredItems = items.filter(item => {

    if (selectedFilter === "favorites") {
      return favoriteIds.includes(item.id);
    }

    if (selectedFilter === "all") {
      return true;
    }

    return item.type === selectedFilter;
  });

  return (
    <div id="page">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              items={filteredItems}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
            />
          }
        />

        <Route path="/about" element={<About />} />

        <Route
          path="/add"
          element={<AddItem onAddItem={addItem} />}
        />
      </Routes>
    </div>
  );
}

export default App;

