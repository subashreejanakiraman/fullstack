const form = document.getElementById("tableForm");
const tableContainer = document.getElementById("tableContainer");
const resetBtn = document.getElementById("resetBtn");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const rows = parseInt(document.getElementById("rows").value);
    const cols = parseInt(document.getElementById("cols").value);
    const prefix = document.getElementById("prefix").value;

    // Validation
    if (rows < 1 || rows > 20 || cols < 1 || cols > 20) {
        alert("Rows and Columns must be between 1 and 20");
        return;
    }

    tableContainer.innerHTML = ""; // clear old table

    const table = document.createElement("table");

    for (let i = 1; i <= rows; i++) {
        const tr = document.createElement("tr");

        for (let j = 1; j <= cols; j++) {
            const td = document.createElement("td");
            td.textContent = `${prefix} ${i}-${j}`;
            tr.appendChild(td);
        }

        table.appendChild(tr);
    }

    tableContainer.appendChild(table);
});

// Reset button
resetBtn.addEventListener("click", function () {
    tableContainer.innerHTML = "";
    form.reset();
});