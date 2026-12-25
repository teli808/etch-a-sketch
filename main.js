function setUpGrid(numOfSquares = 16) {
    const grid = document.querySelector(".grid-container");

    for (let x = 0; x < numOfSquares; x++) {
        const newSquare = document.createElement("div");

        newSquare.setAttribute("class", "grid-square");

        // Hover effect
        newSquare.addEventListener("mouseover", addHoverEffect);
        newSquare.addEventListener("mouseleave", removeHoverEffect);
        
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

function removeHoverEffect(event) {
    const gridSquare = event.target;
    gridSquare.style.backgroundColor = "white";
}

setUpGrid();
setUpButtonListener();