
const deckList = document.querySelector("#deck-list");
const deckFilter = document.querySelector("#deck-filter");

let favoriteDecks = JSON.parse(                                                 // Retrieve favorite IDs from localStorage
  localStorage.getItem("favoriteDecks") || "[]"
);

function renderItems(itemsToRender) {                                           // Create and display decks
  deckList.innerHTML = "";                                                      // Clear existing cards

  itemsToRender.forEach(deck => {

    const article = document.createElement("article");
    article.classList.add("deck");
    
    const title = document.createElement("h2");
    title.classList.add("deckTitle");
    title.textContent = deck.name;

    const image = document.createElement("img");

    if (deck.image) {
      image.src = deck.image;
      image.alt = deck.name;
    }

    const textbox = document.createElement("div");
    textbox.classList.add("textbox");

    const description = document.createElement("p");
    description.textContent = deck.description;

    const deckInfo = document.createElement("p");                               // Create deck information
    deckInfo.textContent = `Format: ${deck.type} | Colors: ${deck.color} | Mana: ${deck.mana}`;

    const favoriteButton = document.createElement("button");                    // Create favorite button

    function updateFavoriteButton() {                                           // Update favorite indicator
      const isFavorite = favoriteDecks.includes(deck.id);

      favoriteButton.textContent = isFavorite
        ? "★ Favorited"
        : "☆ Add to Favorites";

      favoriteButton.setAttribute(
        "aria-pressed",
        String(isFavorite)
      );
    }

    updateFavoriteButton();


    favoriteButton.addEventListener("click", () => {

      if (favoriteDecks.includes(deck.id)) {
        favoriteDecks = favoriteDecks.filter(
          id => id !== deck.id
        );
      } else {
        favoriteDecks.push(deck.id);
      }

      localStorage.setItem(                                                     // Save favorites to localStorage
        "favoriteDecks",
        JSON.stringify(favoriteDecks)
      );

      updateFavoriteButton();
    });

    
    textbox.appendChild(description);                                           // Add elements to textbox
    textbox.appendChild(deckInfo);

    article.appendChild(title);                                                 // Add elements to article

    if (deck.image) {
      article.appendChild(image);
    }

    article.appendChild(textbox);
    article.appendChild(favoriteButton);

    deckList.appendChild(article);                                              // Add article to deck list
  });
}

function filterDecks() {                                                        // Filter decks

  const selectedFilter = deckFilter.value;

  let filteredItems;

  if (selectedFilter === "favorites") {

    filteredItems = decks.filter(deck =>
      favoriteDecks.includes(deck.id)
    );

  } else if (selectedFilter === "EDH" ||
             selectedFilter === "Standard" ||
             selectedFilter === "Modern") {

    filteredItems = decks.filter(deck =>
      deck.type === selectedFilter
    );

  } else {
    filteredItems = decks;
  }

  renderItems(filteredItems);
}

renderItems(decks);
deckFilter.addEventListener("change", filterDecks);







