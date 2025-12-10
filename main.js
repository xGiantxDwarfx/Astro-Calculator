// Write your JavaScript code here!
var planets = [
    ['Pluto', 0.06],
    ['Neptune', 1.148],
    ['Uranus', 0.917],
    ['Saturn', 1.139],
    ['Jupiter', 2.640],
    ['Mars', 0.3895],
    ['Moon', 0.1655],
    ['Earth', 1],
    ['Venus', 0.9032],
    ['Mercury', 0.377],
    ['Sun', 27.9],
];
//.forEach', 'document.createElement', 'document, getElementbyid //
//Iterate 
//createElement
//Planet Label
// Add Value
// Append to select

let planetsList = document.getElementById("planets");
// { } is a curly brace
for (let i = 0; i < planets.length; i++) {
    const option = document.createElement("option");
    option.value = planets[i][0];
    option.textContent = planets[i][0];
    planetsList.appendChild(option);
}

//Handle Button Click
function handleClickEvent() {
    let userWeight = parseFloat(document.getElementById("user-weight").value);
    let planetName = planetsList.value;

//isNaN means if not a valid number! Hence enter a valid number!
    if (isNaN(userWeight)) {
        document.getElementById("output").textContent = "Enter a valid number!";
        return;
}

//Whats Calculated
let result = calculateWeight(userWeight, planetName);

document.getElementById("output").textContent = 
`If you were on ${planetName}, you would weigh ${result.toFixed(2)} lbs.`;
}

//Weight Calculation
function calculateWeight(weight, planetName) {
    // Gravity for selected planet
    for (let i=0; i < planets.length; i++) {
        if (planets[i][0] === planetName) {
        let multiplier = planets[i][1];
        return weight * multiplier;
        }
    }
}


//let fruits = ["strawberry", "blueberry", "cherry"];
//console.log(fruits[2])