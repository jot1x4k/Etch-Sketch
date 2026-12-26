const grid_container = document.querySelector(".grid-container");

const ROWS = 16;
const COLUMNS = 16;
const GRID_SIZE = ROWS * COLUMNS;

function initGrid() {
    for (let index = 0; index < GRID_SIZE; index++) {
        if (index % ROWS === 0) {
            console.log("true at idx=" + index);
            const row = document.createElement("div");
            row.className = "row";

            for (let j = 0; j < COLUMNS; j++) {
                const column = document.createElement("div");
                column.className = "column";
                column.textContent = j;
                row.appendChild(column);
            }
            grid_container.appendChild(row);
        } else {
            console.log("false at idx=" + index);
        }
    }
}

initGrid();