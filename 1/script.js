// Function to add student dynamically
function addStudent() {
    const name = document.getElementById("studentName").value;
    const company = document.getElementById("companyName").value;

    if (name === "" || company === "") {
        alert("Please enter both fields!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = `${name} - ${company}`;

    document.getElementById("studentList").appendChild(li);

    // Clear input fields
    document.getElementById("studentName").value = "";
    document.getElementById("companyName").value = "";
}

// AJAX using Fetch API
function loadFromJSON() {
    fetch("students.json")
        .then(response => response.json())
        .then(data => {
            const list = document.getElementById("studentList");

            data.forEach(student => {
                const li = document.createElement("li");
                li.textContent = `${student.name} - ${student.company}`;
                list.appendChild(li);
            });
        })
        .catch(error => console.error("Error loading JSON:", error));
}