const grid_container = document.createElement("div");
const grid_section = document.querySelector(".grid-section");

function getRandomBetween(min, max) {
    return Math.random() * (max - min) + min;
}

function getRandomRgb() {
    let n1 = getRandomBetween(0, 256);
    let n2 = getRandomBetween(0, 256);
    let n3 = getRandomBetween(0, 256);
    const rgb = `rgb(${n1}, ${n2}, ${n3})`;
    return rgb;
}

function handleHoverGridItem(event) {
    const element = event.currentTarget;
    element.setAttribute("style", `background-color:${getRandomRgb()};`);
}

function isValidSize(size) {
    if (size > 100 || size <= 0) {
        throw "Invalid size! Min:0 Max:100";
    }
}

function handleModifyGrid() {
    try {
        const newRow = prompt("New number of rows:");
        isValidSize(newRow);
        const newColumn = prompt("New number of columns:");
        isValidSize(newColumn);
        initGrid(newRow, newColumn);
    } catch (e) {
        window.alert(e);
    }
}

function clearGrid() {
    while (grid_container.firstChild) {
        grid_container.removeChild(grid_container.firstChild);
    }
}

function initGrid(rows, columns) {
    clearGrid();
    grid_container.className = "grid-container";
    grid_size = rows * columns;

    for (let index = 0; index < grid_size; index++) {
        if (index % rows === 0) {
            const row = document.createElement("div");
            row.className = "row";

            for (let j = 0; j < columns; j++) {
                const column = document.createElement("div");
                column.className = "column";
                column.addEventListener("mouseover", handleHoverGridItem)
                row.appendChild(column);
            }
            grid_container.appendChild(row);
        }
    }
    const grid_indicator = document.querySelector("#grid-indicator");
    grid_indicator.textContent = "Current grid size: " + rows + " rows X " + columns + " columns.";

    grid_section.appendChild(grid_container);
}

/* Default grid size 16 rows X 16 columns */
initGrid(40, 40);