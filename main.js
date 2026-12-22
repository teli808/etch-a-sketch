function setUpGrid() {
    const grid = document.querySelector(".grid-container");

    for (let x = 0; x < 16; x++) {
        const newSquare = document.createElement("div");

        newSquare.setAttribute("class", "grid-square");

        // Hover effect
        newSquare.addEventListener("mouseover", addHoverEffect);

        grid.appendChild(newSquare);
    }
}

function addHoverEffect(event) {
    const gridSquare = event.target;
    gridSquare.style.backgroundColor = "black";
}

setUpGrid();