const grid_container = document.querySelector(".grid-container");

const ROWS = 16;
const COLUMNS = 16;
const GRID_SIZE = ROWS * COLUMNS;

function handleHoverGridItem(event) {
    const element = event.currentTarget;
    element.setAttribute("style", "background-color:red;");
}

function initGrid() {
    for (let index = 0; index < GRID_SIZE; index++) {
        if (index % ROWS === 0) {
            const row = document.createElement("div");
            row.className = "row";

            for (let j = 0; j < COLUMNS; j++) {
                const column = document.createElement("div");
                column.className = "column";
                column.addEventListener("mouseover", handleHoverGridItem)
                row.appendChild(column);
            }
            grid_container.appendChild(row);
        }
    }
}

initGrid();