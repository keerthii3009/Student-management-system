
const studentForm = document.getElementById("studentForm");

const studentList = document.getElementById("studentList");

const emptyMessage = document.getElementById("emptyMessage");


// Listen for form submission

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values from input fields

    const name = document.getElementById("name").value.trim();

    const age = document.getElementById("age").value;

    const gender = document.getElementById("gender").value;

    const course = document.getElementById("course").value;

    const email = document.getElementById("email").value.trim();


    // Create a new table row

    const row = document.createElement("tr");


    // Create table cells and add student details

    const details = [name, age, course, gender, email];

    details.forEach(function(detail) {

        const cell = document.createElement("td");

        cell.textContent = detail;

        row.appendChild(cell);

    });


    // Create Delete button

    const actionCell = document.createElement("td");

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "🗑 Delete";

    deleteButton.classList.add("delete-btn");


    // Delete the selected student

    deleteButton.addEventListener("click", function() {

        row.remove();

        updateEmptyMessage();

    });


    actionCell.appendChild(deleteButton);

    row.appendChild(actionCell);


    // Add the new row to the table

    studentList.appendChild(row);


    // Clear the form

    studentForm.reset();

    updateEmptyMessage();

});


// Show message when there are no records

function updateEmptyMessage() {

    if (studentList.children.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

}
