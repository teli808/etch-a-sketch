function setUpGrid(rowsAndColumns = 16) {
    const grid = document.querySelector(".grid-container");

    // Current problem: It is 64 x 64, not 64 squares total.

    // Step one: get the width of the current container
    const gridDimension = grid.offsetWidth; // width & height are the same

    console.log(gridDimension);

    // Step two: calculate the size of each square
    const squareDimension = gridDimension / rowsAndColumns + "px";

    console.log(squareDimension);

    for (let x = 0; x < rowsAndColumns * rowsAndColumns; x++) {
        const newSquare = document.createElement("div");

        newSquare.setAttribute("class", "grid-square");

        // Step three: Set the square size
        newSquare.style.width = squareDimension;
        newSquare.style.height = squareDimension;

        // Hover effect
        newSquare.addEventListener("mouseover", addHoverEffect);
        // newSquare.addEventListener("mouseleave", removeHoverEffect);
        
        grid.appendChild(newSquare);
    }
}

function setUpButtonListener() {
    const button = document.querySelector("button");
    button.addEventListener("click", changeGrid);
}

function changeGrid() {
    const numOfSquares = prompt("How many squares do you want? Limit is 100.");

    if (numOfSquares > 100) return;

    wipeGrid();

    setUpGrid(numOfSquares);
}

function wipeGrid() {
    const grid = document.querySelector(".grid-container");
    grid.replaceChildren();
}

function setSquareDimensions(grid, squareElement) {
    // Get grid size

    // Set square element to the size divided by number of squares
}

function addHoverEffect(event) {
    const gridSquare = event.target;
    gridSquare.style.backgroundColor = "black";
}

// function removeHoverEffect(event) {
//     const gridSquare = event.target;
//     gridSquare.style.backgroundColor = "white";
// }

setUpGrid();
setUpButtonListener();