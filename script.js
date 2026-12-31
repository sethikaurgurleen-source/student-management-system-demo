function displayStudents(studentData = students) {
    const tableBody = document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    if (studentData.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No student records found.";

        row.appendChild(cell);
        tableBody.appendChild(row);
    }

    studentData.forEach(function(student) {
        const row = document.createElement("tr");

        const details = [
            student.studentId,
            student.name,
            student.email,
            student.phone,
            student.course
        ];

        details.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value || "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = function() {
            editStudent(student.id);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = function() {
            deleteStudent(student.id);
        };

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        tableBody.appendChild(row);
    });

    document.getElementById("totalStudents").textContent = students.length;
}
