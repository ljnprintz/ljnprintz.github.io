// TO ADD A PRODUCT: put its photo in the images folder, copy one line below and change it.
// category: "Toys" or "Home accessories" (spelled exactly like that).
// For more than one photo: photo:["images/a.jpg","images/b.jpg"] (first one shows first).
// photo: "" shows a "Photo coming soon" space.  price: "" shows "Ask for price".
// FILAMENT COLOURS in the toy dropdowns. Add or remove lines. Use three codes for a tri-colour filament.
const COLOURS = {
 "White":["#eeeeea"], "Black":["#232326"], "Grey":["#8b8e92"], "Blue":["#1661c9"], "Red":["#c11f24"],
 "Yellow":["#ecd313"], "Luminous green":["#20ea55"],
 "Velvet Twilight (tri-colour silk)":["#2440b8","#8c1838","#54208c"]
};
const PRODUCTS = [
 {name:"Remote control stand", model:"remote", category:"Home accessories", price:"R220", colours:["Black", "White", "Grey", "Blue", "Red", "Yellow", "Luminous green"], photo:"images/remote.jpg"},
 {name:"Dragon Egg and Dragon combo", model:"combo", category:"Toys", price:"R160 Velvet Twilight, R140 black or white", prices:{"Velvet Twilight (tri-colour silk)":"R160","Black":"R140","White":"R140"}, photo:["images/combo-both.jpg", "images/combo-egg.jpg", "images/combo-dragon.jpg"]},
 {name:"Flexi Dragon Egg", model:"egg", category:"Toys", photo:["images/egg.jpg","images/egg-open.jpg"], price:"R165"},
 {name:"Flexi shark", model:"shark", category:"Toys", photo:"images/shark.jpg", price:"R70"},
 {name:"Flexi lizard", model:"lizard", category:"Toys", photo:"images/dragon.jpg", price:"R90"},
 {name:"Folding fidget cube", model:"folding", category:"Toys", photo:"images/folding.jpg", price:"R70"},
 {name:"Planetary gear spinners", model:"spinners", category:"Toys", photo:"images/spinners.jpg", price:"From R70"},
];
