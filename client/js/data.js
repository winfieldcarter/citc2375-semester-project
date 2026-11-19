/*Define an array named items containing at least 6 objects.
Every object must contain the same core fields: id, title/name, 
category/type, description, and at least one additional project-specific field.*/

function Deck(id, name, type, description, color, mana, image) {
  this.id = id;
  this.name = name;
  this.type = type;
  this.description = description;
  this.color = color;
  this.mana = mana;
  this.image = image;
}

/*Define an array named items containing at least 6 objects.*/
const atraxa = new Deck(1, "Planar Threats", "EDH", "First Deck", "GWUB", 7, "images/atraxa.png");

const mothman = new Deck(2, "Mill to Win", "EDH", "Mill out your opponents", "BGU", 4, "images/mothman.jpeg");

const phelddagrif = new Deck(3, "Phelddafun", "EDH", "Give gifts that really aren't gifts", "WUG", 4, "images/phelddagrif.jpeg");

const valgavoth = new Deck(4, "Lord of Pain", "EDH", "Damage doesn't hurt untless you only have 1 life", "BR", 4, "images/valgavoth.jpeg");

const pako = new Deck(5, "Good Boy", "Standard", "He plays fetch. Need I say more?", "GUR", 5, );

const gwenom = new Deck(6, "Lets Go Gambling", "Modern", "You never know what will be on the top of your library but lets hope you can pay for it.", "B", 5);

const decks = [atraxa, mothman, phelddagrif, valgavoth, pako, gwenom];

console.log("");//Makes console easier to differentiate app.js from data.js
for(deck of decks){
    console.log(deck.name)
}

/*Create a function that receives an item ID and returns the matching object. */
function itemIdCheck(id, decks){
    for(deck of decks){
        if(deck.id === id){
            return deck.name
        }
    }
}

/*Create a function that receives a category/type and returns only matching items. 
Use an array method such as filter.*/
function edhDeckCheck(deck){
    return deck.type === "EDH";
}

/*Create a function that calculates a meaningful summary using a loop or array method. 
Examples include average rating, total duration, average cost, number of favorites, 
or count by category. */
function avgManaCost(decks){
    let total = 0;
    for(deck of decks){
        total += deck.mana;
    }
    return (total / decks.length)
}



