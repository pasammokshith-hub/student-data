const API_URL = "http://localhost:5000/api/students";
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");
const saveBtn = document.getElementById("saveBtn");
const tableBody = document.getElementById("studentTableBody");
const hiddenId = document.getElementById("studentId");

// Fetch all students
async function fetchStudents() {
  const res = await fetch(API_URL);
  const students = await res.json();
  renderStudents(students);
}

// Render table
function renderStudents(students) {
  tableBody.innerHTML = "";
  students.forEach(student => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td>
        <button class="action-btn edit" onclick="editStudent('${student._id}', '${student.name}', ${student.age}, '${student.course}')">Edit</button>
        <button class="action-btn delete" onclick="deleteStudent('${student._id}')">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Add or Update Student
saveBtn.addEventListener("click", async () => {
  const name = nameInput.value.trim();
  const age = parseInt(ageInput.value);
