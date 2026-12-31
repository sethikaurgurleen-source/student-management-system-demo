
function exportStudents() {
    if (students.length === 0) {
        alert("No student records available to export!");
        return;
    }

    const headers = [
        "Student ID",
        "Name",
        "Email",
        "Phone",
        "Course"
    ];

    function escapeCSV(value) {
        let text = String(value ?? "");

        if (/^\s*[=+\-@]/.test(text)) {
            text = "'" + text;
        }

        return '"' + text.replace(/"/g, '""') + '"';
    }

    const rows = [headers];

    students.forEach(function(student) {
        rows.push([
            student.studentId,
            student.name,
            student.email,
            student.phone,
            student.course
        ]);
    });

    const csvContent =
        "\uFEFF" +
        rows.map(function(row) {
            return row.map(escapeCSV).join(",");
        }).join("\r\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "student-records.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    alert("Student records exported successfully!");
}
