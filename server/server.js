
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Custom request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// In-memory collection
let items = [
  {
    id: 1,
    name: "Planar Threats",
    type: "EDH",
    description: "First Deck",
    color: "GWUB",
    mana: 7,
    image: "images/atraxa.png"
  },
  {
    id: 2,
    name: "Mill to Win",
    type: "EDH",
    description: "Mill out your opponents",
    color: "BGU",
    mana: 4,
    image: "images/mothman.jpeg"
  },
  {
    id: 3,
    name: "Phelddafun",
    type: "EDH",
    description: "Give gifts that really aren't gifts",
    color: "WUG",
    mana: 4,
    image: "images/phelddagrif.jpeg"
  },
  {
    id: 4,
    name: "Lord of Pain",
    type: "EDH",
    description: "Damage doesn't hurt unless you only have 1 life",
    color: "BR",
    mana: 4,
    image: "images/valgavoth.jpeg"
  },
  {
    id: 5,
    name: "Good Boy",
    type: "Standard",
    description: "He plays fetch. Need I say more?",
    color: "GUR",
    mana: 5,
    image: ""
  },
  {
    id: 6,
    name: "Lets Go Gambling",
    type: "Modern",
    description: "You never know what will be on the top of your library but lets hope you can pay for it.",
    color: "B",
    mana: 5,
    image: ""
  }
];

// Generate unique numeric IDs
let nextId = Math.max(...items.map(item => item.id)) + 1;


// GET /api/health
// Check whether the API is running
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok"
  });
});


// GET /api/items
// Return all items
app.get("/api/items", (req, res) => {
  res.status(200).json(items);
});


// GET /api/items/:id
// Return one item by ID
app.get("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);

  const item = items.find(item => item.id === id);

  if (!item) {
    return res.status(404).json({
      error: "Item not found"
    });
  }

  res.status(200).json(item);
});


// POST /api/items
// Create a new item
app.post("/api/items", (req, res) => {
  const newItem = {
    ...req.body,
    id: nextId++
  };

  items.push(newItem);

  res.status(201).json(newItem);
});


// PUT /api/items/:id
// Update an existing item
app.put("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = items.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Item not found"
    });
  }

  const updatedItem = {
    ...req.body,
    id: id
  };

  items[index] = updatedItem;

  res.status(200).json(updatedItem);
});


// DELETE /api/items/:id
// Delete an existing item
app.delete("/api/items/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = items.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: "Item not found"
    });
  }

  const deletedItem = items.splice(index, 1)[0];

  res.status(200).json({
    message: "Item deleted successfully",
    item: deletedItem
  });
});


// Start the server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API listening on port ${PORT}`);
});
