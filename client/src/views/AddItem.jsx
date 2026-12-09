
import { useState } from "react";

function AddItem({ onAddItem }) {
  const [deckName, setDeckName] = useState("");
  const [format, setFormat] = useState("");
  const [colors, setColors] = useState([]);
  const [deckDescription, setDeckDescription] = useState("");

  // Handle color checkbox selections
  function handleColorChange(event) {
    const color = event.target.value;

    if (event.target.checked) {
      setColors(previousColors => [...previousColors, color]);
    } else {
      setColors(previousColors =>
        previousColors.filter(item => item !== color)
      );
    }
  }

  // Handle form submission
  function handleSubmit(event) {
  event.preventDefault();

  const newDeck = {
    id: Date.now(),
    name: deckName,
    type: format,
    colors: colors,
    description: deckDescription
  };

  onAddItem(newDeck);

  alert("Deck added successfully!");

  setDeckName("");
  setFormat("");
  setColors([]);
  setDeckDescription("");
}

  return (
    <section className="container">
      <h2>Add a New Deck</h2>

      <form onSubmit={handleSubmit}>

        <p>
          <label htmlFor="deckName">Deck Name:</label>
          <input
            type="text"
            id="deckName"
            name="deckName"
            value={deckName}
            onChange={(event) => setDeckName(event.target.value)}
            required
          />
        </p>

        <fieldset>
          <legend>Format</legend>

          {["EDH", "Standard", "Modern"].map(option => (
            <label key={option}>
              <input
                type="radio"
                name="format"
                value={option}
                checked={format === option}
                onChange={(event) => setFormat(event.target.value)}
                required
              />
              {option}
            </label>
          ))}
        </fieldset>

        <fieldset>
          <legend>Color Identity</legend>

          {["White", "Blue", "Black", "Red", "Green"].map(color => (
            <label key={color}>
              <input
                type="checkbox"
                name="color_identity"
                value={color}
                checked={colors.includes(color)}
                onChange={handleColorChange}
              />
              {color}
            </label>
          ))}
        </fieldset>

        <p>
          <label htmlFor="deckDescription">
            Deck Description:
          </label>

          <textarea
            id="deckDescription"
            name="deckDescription"
            rows="4"
            cols="50"
            value={deckDescription}
            onChange={(event) => setDeckDescription(event.target.value)}
            required
          />
        </p>

        <button type="submit">Submit</button>

      </form>

      <footer>
        <h2>Add More To Your Collection!</h2>
        <a
          className="links"
          href="https://www.tcgplayer.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          TCG Player
        </a>
      </footer>
    </section>
  );
}

export default AddItem;
