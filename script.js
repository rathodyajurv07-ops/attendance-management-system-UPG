// Load students from localStorage or initialize empty array
let students = JSON.parse(localStorage.getItem("students")) || [];

// Save students array to localStorage
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display students in the table
function displayStudents() {
    const table = document.getElementById("studentTable");
    if (!table) return;

    table.innerHTML = "";
    students.forEach((student, index) => {
        table.innerHTML += `<tr>
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td><button onclick="markAttendance(${index})" class="btn btn-success btn-sm">Mark Attendance</button></td>
        </tr>`;
    });
}

// Add student from form
document.getElementById("addStudentForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("studentId").value.trim();

    if(name === "" || id === "") {
        alert("Please fill in all fields");
        return;
    }

    // Check for duplicate ID
    const duplicate = students.find(s => s.id === id);
    if(duplicate) {
        alert("Student ID already exists!");
        return;
    }

    students.push({ name, id, attendance: [] });
    saveStudents();
    displayStudents();
    this.reset();
});

// Search students in table
function searchStudent() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    const table = document.getElementById("studentTable");
    table.innerHTML = "";
    students.forEach((student, index) => {
        if(student.name.toLowerCase().includes(query) || student.id.includes(query)) {
            table.innerHTML += `<tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.id}</td>
                <td><button onclick="markAttendance(${index})" class="btn btn-success btn-sm">Mark Attendance</button></td>
            </tr>`;
        }
    });
}

// Mark attendance for a student
function markAttendance(index) {
    const today = new Date().toLocaleDateString();

    // Check if attendance already marked today
    const alreadyMarked = students[index].attendance.find(a => a.date === today);
    if(alreadyMarked) {
        alert(`${students[index].name} already marked for today!`);
        return;
    }

    students[index].attendance.push({ date: today, status: "Present" });
    saveStudents();
    alert(`${students[index].name}'s attendance marked for ${today}`);
}

// Initialize table on page load
window.onload = displayStudents;
