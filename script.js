
const STORAGE_KEY = "studentManagementRecords";

function loadStudents() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(saved)) return [];

        return saved.map(function(student, index) {
            return {
                id: student.id || Date.now() + index,
                studentId: student.studentId || "",
                name: student.name || "",
                email: student.email || "",
                phone: student.phone || "",
                course: student.course || ""
            };
        });
    } catch (error) {
        console.error("Error loading students:", error);
        return [];
    }
}

let students = loadStudents();

function saveStudents() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(students)
    );
}

function addStudent() {
    const studentId = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const course = document.getElementById("studentCourse").value.trim();

    if (!studentId || !name || !email || !phone || !course) {
        alert("Please fill in all student details!");
        return;
    }

    const duplicate = students.some(function(student) {
        return student.studentId.toLowerCase() === studentId.toLowerCase();
    });

    if (duplicate) {
        alert("This Student ID already exists!");
        return;
    }

    students.push({
        id: Date.now(),
        studentId: studentId,
        name: name,
        email: email,
        phone: phone,
        course: course
    });

    saveStudents();
    clearForm();
    displayStudents();

    alert("Student added successfully!");
}

function clearForm() {
    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("studentEmail").value = "";
    document.getElementById("studentPhone").value = "";
    document.getElementById("studentCourse").value = "";
}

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
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";

        editButton.addEventListener("click", function() {
            editStudent(student.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tableBody.appendChild(row);
    });

    document.getElementById("totalStudents").textContent = students.length;
}

function searchStudents() {
    const searchValue = document
        .getElementById("searchStudent")
        .value.toLowerCase().trim();

    const filteredStudents = students.filter(function(student) {
        return (
            student.studentId.toLowerCase().includes(searchValue) ||
            student.name.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue) ||
            student.phone.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue)
        );
    });

    displayStudents(filteredStudents);
}

function editStudent(id) {
    const student = students.find(function(item) {
        return item.id === id;
    });

    if (!student) return;

    const newId = prompt("Enter Student ID:", student.studentId);
    if (newId === null) return;

    const newName = prompt("Enter Student Name:", student.name);
    if (newName === null) return;

    const newEmail = prompt("Enter Student Email:", student.email);
    if (newEmail === null) return;

    const newPhone = prompt("Enter Phone Number:", student.phone);
    if (newPhone === null) return;

    const newCourse = prompt("Enter Course:", student.course);
    if (newCourse === null) return;

    const values = [newId, newName, newEmail, newPhone, newCourse];

    if (values.some(function(value) {
        return !value.trim();
    })) {
        alert("All fields are required!");
        return;
    }

    const duplicate = students.some(function(item) {
        return item.id !== id &&
            item.studentId.toLowerCase() === newId.trim().toLowerCase();
    });

    if (duplicate) {
        alert("This Student ID already exists!");
        return;
    }

    student.studentId = newId.trim();
    student.name = newName.trim();
    student.email = newEmail.trim();
    student.phone = newPhone.trim();
    student.course = newCourse.trim();

    saveStudents();
    searchStudents();

    alert("Student updated successfully!");
}

function deleteStudent(id) {
    const confirmed = confirm("Do you want to delete this student?");

    if (!confirmed) return;

    students = students.filter(function(student) {
        return student.id !== id;
    });

    saveStudents();
    searchStudents();

    alert("Student deleted successfully!");
}

displayStudents();

console.log("Student Management System Loaded Successfully!");
