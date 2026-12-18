// Get the college dropdown
const college = document.getElementById("college");

const department = document.getElementById("department");

const form = document.querySelector("form");

const element = document.querySelector("h3");

// Listen for changes
college.addEventListener("change", function () {
  // Get the selected college
  const selectedCollege = college.value;

  if (selectedCollege === "informatics") {
    department.innerHTML = `
        <option value="">Choose Department</option>
        <option value="computer-science">Computer Science</option>
        <option value="it">Information Technology</option>
    `;
  } else if (selectedCollege === "natural-science") {
    department.innerHTML = `
        <option value="">Choose Department</option>
        <option value="chemistry">Chemistry</option>
        <option value="physics">Physics</option>
    `;
  } else {
    department.innerHTML = `
        <option value="">Choose Department</option>
    `;
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const collegeValue = college.value;
  const departmentValue = department.value;

  const sex = document.querySelector('input[name="sex"]:checked');

  const age = document.getElementById("age").value;
  const birthdate = document.getElementById("birthdate").value;

  // Check required fields
  if (collegeValue === "") {
    alert("Please select a college");
    return;
  }

  if (departmentValue === "") {
    alert("Please select a department");
    return;
  }

  if (!sex) {
    alert("Please select your sex");
    return;
  }

  if (age === "" || age < 1 || age > 120) {
    alert("Please enter a valid age");
    return;
  }

  if (birthdate === "") {
    alert("Please enter your birthdate");
    return;
  }

  alert("Registration successful!");

  element.textContent = "Registration successful!";
  element.style.color = "springGreen";
});
