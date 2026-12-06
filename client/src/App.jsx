
import { useState, useEffect } from "react";
import { items } from "./data.js";
import Header from "./components/Header.jsx";
import ItemList from "./components/ItemList.jsx";
import "./App.css";

function App() {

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

  // Filter items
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

    <section className="container">
      <label htmlFor="deck-filter">Filter Decks: </label>

      <select
        id="deck-filter"
        value={selectedFilter}
        onChange={(event) =>
          setSelectedFilter(event.target.value)
        }
      >
        <option value="all">All Decks</option>
        <option value="EDH">EDH</option>
        <option value="Standard">Standard</option>
        <option value="Modern">Modern</option>
        <option value="favorites">Favorites</option>
      </select>

      <ItemList
        items={filteredItems}
        favoriteIds={favoriteIds}
        onToggleFavorite={toggleFavorite}
      />
    </section>
  </div>
);
}

export default App;
