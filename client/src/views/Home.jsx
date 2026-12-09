
import ItemList from "../components/ItemList.jsx";

function Home({
  items,
  favoriteIds,
  onToggleFavorite,
  selectedFilter,
  setSelectedFilter
}) {
  return (
    <section className="container">
      <label htmlFor="deck-filter">
        Filter Decks:
      </label>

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
        items={items}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />
    </section>
  );
}

export default Home;
