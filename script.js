console.log("Hello World, I am tired");


// Select the button element by its ID
const button = document.getElementById("changeBtn");


// Create an array of colors to choose from
const colors = ["red", "blue", "green", "yellow", "purple", "orange", "pink"];


// Add a click event listener to the button
button.addEventListener("click", changeColor);

// Function to change the background color
function changeColor() {
    const randomColor = Math.floor(Math.random() * colors.length);

    document.body.style.backgroundColor = colors[randomColor];
}
