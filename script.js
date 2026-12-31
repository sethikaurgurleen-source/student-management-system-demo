
const STORAGE_KEY = "studentManagementRecords";

let students = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function addStudent() {
    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();

    if (name === "" || email === "") {
        alert("Please enter student name and email!");
        return;
    }

    const student = {
        id: Date.now(),
        name: name,
        email: email
    };

    students.push(student);
    saveStudents();

    document.getElementById("studentName").value = "";
    document.getElementById("studentEmail").value = "";

    displayStudents();
    alert("Student saved successfully!");
}

function displayStudents(studentData = students) {
    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    studentData.forEach(function(student) {
        const li = document.createElement("li");

        const info = document.createElement("span");
        info.textContent = student.name + " - " + student.email;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        li.appendChild(info);
        li.appendChild(deleteButton);
        studentList.appendChild(li);
    });

    document.getElementById("totalStudents").textContent = students.length;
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
    displayStudents();
    alert("Student deleted successfully!");
}

displayStudents();

console.log("Student Management System Loaded Successfully!");
