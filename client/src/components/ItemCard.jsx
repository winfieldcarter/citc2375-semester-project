
export default function ItemCard({
  item,
  isFavorite,
  onToggleFavorite
}) {
  return (
    <article className="deck">

      <h2 className="deckTitle">
        {item.name}
      </h2>

      {item.image && (
        <img
          src={item.image}
          alt={item.name}
        />
      )}

      <div className="textbox">
        <p>{item.description}</p>

        <p>
          Format: {item.type} |
          Colors: {item.color} |
          Mana: {item.mana}
        </p>
      </div>

      <button
        onClick={() => onToggleFavorite(item.id)}
        aria-pressed={isFavorite}
      >
        {isFavorite
          ? "★ Favorited"
          : "☆ Add to Favorites"}
      </button>

    </article>
  );
}
