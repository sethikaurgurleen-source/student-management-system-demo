function printStudents() {
    const table = document.querySelector(".table-container table");

    if (!table) {
        alert("Student table not found!");
        return;
    }

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to print records.");
        return;
    }

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Student Records</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 20px;
                }

                h1 {
                    text-align: center;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    border: 1px solid #333;
                    padding: 10px;
                    text-align: left;
                }

                th {
                    background: #eeeeee;
                }
            </style>
        </head>
        <body>
            <h1>Student Management System</h1>
            ${table.outerHTML}
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
}
