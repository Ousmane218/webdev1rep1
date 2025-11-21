const form = document.getElementById("profileForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Clear old error messages
  document.getElementById("nameError").textContent = "";
  document.getElementById("ageError").textContent = "";

  // Get values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const bio = document.getElementById("bio").value.trim();
  const newsletter = document.getElementById("newsletter").checked;

  let valid = true;

  // Validate name
  if (name.length < 3) {
    document.getElementById("nameError").textContent = "Name must be at least 3 characters.";
    valid = false;
  }

  // Validate age
  if (isNaN(age) || age < 13 || age > 120) {
    document.getElementById("ageError").textContent = "Age must be between 13 and 120.";
    valid = false;
  }

  if (!valid) return;

  // Display the result
  result.innerHTML = `
    <h3>Profile Created Successfully!</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Age:</strong> ${age}</p>
    <p><strong>Bio:</strong> ${bio || "No bio provided."}</p>
    <p><strong>Newsletter:</strong> ${newsletter ? "Subscribed" : "Not Subscribed"}</p>
  `;

  result.style.display = "block";
  form.reset();
});
