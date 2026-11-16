// Request Information form on the admissions page.
// When the form is submitted, show a personalized thank-you message
// instead of leaving the page.
const form = document.getElementById("info-form");
const message = document.getElementById("form-message");

function showConfirmation(event) {
  // Stop the browers from sending the form to another page
  event.preventDefault();

  const name = document.getElementById("full-name").value;
  const level = document.querySelector('input[name="level"]:checked').value;

  // Choose the next step based on uindergraduate or graduate interest
  let nextStep;
  if (level == "graduate") {
    nextStep =
      "A graduate admissions counselor will email you within two business days with current research areas and faculty who are accepting new students.";
  } else {
    nextStep =
      "An undergraduate admissions counselor will email you within two business days with upcoming information session dates and a campus visit guide.";
  }

  // Put the message on the page and show it
  message.textContent = "Thank you, " + name + "! Ypur request is on its way. " + nextStep
  message.hidden = false;

  console.log(name, level);
}

form.addEventListener("submit", showConfirmation);
