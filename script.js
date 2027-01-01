const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const emptyMessage = document.getElementById("emptyMessage");

const STORAGE_KEY = "students";
let students = loadStudents();

// Load saved student records from LocalStorage
function loadStudents() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

// Save current student records to LocalStorage
function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// Render a single student row using the existing table structure and styling
function renderStudentRow(student) {
    const row = document.createElement("tr");

    // Preserve existing column order: Name, Age, Course, Gender, Email
    const details = [
        student.name,
        student.age,
        student.course,
        student.gender,
        student.email,
    ];

    details.forEach(function (detail) {
        const cell = document.createElement("td");
        cell.textContent = detail;
        row.appendChild(cell);
    });

    // Create Delete button
    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "🗑 Delete";
    deleteButton.classList.add("delete-btn");

    // Delete the selected student from LocalStorage and the table
    deleteButton.addEventListener("click", function () {
        students = students.filter(function (item) {
            return item.id !== student.id;
        });
        saveStudents();
        row.remove();
        updateEmptyMessage();
    });

    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);

    studentList.appendChild(row);
}

// Show message when there are no records
function updateEmptyMessage() {
    if (studentList.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

// Restore saved students on page load
students.forEach(renderStudentRow);
updateEmptyMessage();

// Listen for form submission
studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get values from input fields
    const student = {
        id: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
        name: document.getElementById("name").value.trim(),
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        course: document.getElementById("course").value,
        email: document.getElementById("email").value.trim(),
    };

    students.push(student);
    saveStudents();
    renderStudentRow(student);

    // Clear the form
    studentForm.reset();
    updateEmptyMessage();
});
