function setUpGrid(rowsAndColumns = 16) {
    const grid = document.querySelector(".grid-container");
    const gridDimension = grid.offsetWidth; // width & height are the same
    const squareDimension = gridDimension / rowsAndColumns + "px";

    for (let x = 0; x < rowsAndColumns * rowsAndColumns; x++) {
        const newSquare = document.createElement("div");

        newSquare.setAttribute("class", "grid-square");

        newSquare.style.width = squareDimension;
        newSquare.style.height = squareDimension;
        newSquare.style.padding = "0px";

        // Hover effect
        newSquare.addEventListener("mouseover", addHoverEffect);
        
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