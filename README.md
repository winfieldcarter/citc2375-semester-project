Magic The Gathering Deck List
The end goal of this project is to have a site where I can easily list all of my current decks, adjust the contents, and add new decks.


## Planned Data Model
I plan on having different decks labeled with a title, description and when clicked display the decklist.

## Project Progress Week 3:
The page is structured to have a bar at the top for the header containing the page title

## Project Progress Week 4:
I have styled the page in a darker tone to allow the colors of the individual decks to pop more on the screen. The decks are to be displayed in a flex box while maintaining the image size so it doesnt get strecthed or distorted. Eventually I would like to be able to click on each individual deck to go to a seperate page for the deck. To signify this, I have made it so when you hover over the deck in with "float" above the background.

## Project Progress Week 6:
Created app.js and linked it near the bottom of the body in index.html
Created variables to track how man decks are posted and store the name and mana value of the commander. The for loop is used to print the info for each deck and also sum the mana cost of each for an average of all.

## Project Progress Week 10: 
Created data.js and linked it to index.html
Created 6 new objects that contain id, name, type, description, color, and mana cost(mana);
Created functions to perform differen tasks including: searching an array of objects and returning the deck name of a user defined ID, filters an array of objects into a new array of objects with type of "EDH", and a function to return avg mana cost of all objects in the array.

## Project Progress Week 10: 
Updated site to utilize gridbox instead of flexbox for page layout and deck collection. Items are already being displayed in a grid-like pattern and the structure of gridbox makes since for this. The use of gridbox for the page allows for an easier incorporation of a sidebar which will be updated with feature in a future progress update.

## Project Description:
This site is designed to store multiple decks and store information including: deck name, color(s), format, and decklist. I will be able to select each deck from the home screen and edit each deck individually

## Current Features:
Future plans are to be able to input information to add new decks, including deck lists, and adjust preexisting decks.

## Planned Data Model:

## Live Site:
https://citc2375-semester-project-7y6c.onrender.com

Project Description: It is a collection of magic the gathering decks that I own. It allows me to sort through, add, delete, and categorize my collection.

Features: The user can create new decks by inputing a title, description, type, and color. These new decks will then populate on the home page.

Technology: used react to build the interactive user interface and manage application state. Typescript was to maintain type consistency. Vite is used for the frontend development server and build tools. Nope runs the javascript. CORS allows react to communicate with Express. GitHub hosts the source code. Render hosts and deploys the website.

Local Setup: Clone the repo, install the backend dependencies(cd server, npm install), start the server(npm start), install frontent(cd client, npm install), Create a .env.local file inside client with VITE_API_URL=http://localhost:3000, then in client terminal npm run dev.

API Endpoints: 

GET /api/health Checks whether the API is running. Returns { "status": "ok" }.

GET	/api/items	Retrieves all decks in the collection.

GET	/api/items/:id	Retrieves a specific deck using its ID.

GET /api/health
GET /api/items
GET /api/items/:id
POST /api/items
PUT /api/items/:id
DELETE /api/items/:id

POST	/api/items	Creates a new deck using JSON data and generates a unique numeric ID.

PUT	/api/items/:id	Updates an existing deck using its ID and JSON request body.

DELETE	/api/items/:id	Deletes a deck from the collection using its ID.

Deployment: 
(http://localhost:3000) 
https://citc2375-semester-project-7y6c.onrender.com


Known Limitation: In-memory storage is used to manage deck collection. This means that any edits are lost on server refresh and only persist while server in running.