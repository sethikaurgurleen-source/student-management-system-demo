
const STORAGE_KEY = "studentManagementRecords";

let students = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function addStudent() {
    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();

    if (!name || !email) {
        alert("Please enter student name and email!");
        return;
    }

    students.push({
        id: Date.now(),
        name: name,
        email: email
    });

    saveStudents();

    document.getElementById("studentName").value = "";
    document.getElementById("studentEmail").value = "";

    displayStudents();
    alert("Student added successfully!");
}

function displayStudents(studentData = students) {
    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    studentData.forEach(function(student) {
        const li = document.createElement("li");

        const info = document.createElement("span");
        info.textContent = student.name + " - " + student.email;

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

        li.appendChild(info);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        studentList.appendChild(li);
    });

    document.getElementById("totalStudents").textContent = students.length;
}

function editStudent(id) {
    const student = students.find(function(item) {
        return item.id === id;
    });

    if (!student) return;

    const newName = prompt("Enter updated student name:", student.name);
    if (newName === null) return;

    const newEmail = prompt("Enter updated student email:", student.email);
    if (newEmail === null) return;

    if (!newName.trim() || !newEmail.trim()) {
        alert("Name and email cannot be empty!");
        return;
    }

    student.name = newName.trim();
    student.email = newEmail.trim();

    saveStudents();
    searchStudents();

    alert("Student updated successfully!");
}

function searchStudents() {
    const searchValue = document
        .getElementById("searchStudent")
        .value.toLowerCase();

    const filteredStudents = students.filter(function(student) {
        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue)
        );
    });

    displayStudents(filteredStudents);
}

function deleteStudent(id) {
    students = students.filter(function(student) {
        return student.id !== id;
    });

    saveStudents();
    searchStudents();

    alert("Student deleted successfully!");
}

displayStudents();

console.log("Student Management System Loaded Successfully!");
