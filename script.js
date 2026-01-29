const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  validateInputs();
});

function validateInputs() {
  checkName();
  checkEmail();
  checkPassword();
  checkConfirmPassword();
}

function setError(input, message) {
  const small = input.nextElementSibling;
  input.className = "error";
  small.innerText = message;
}

function setSuccess(input) {
  const small = input.nextElementSibling;
  input.className = "success";
  small.innerText = "";
}

function checkName() {
  if (nameInput.value.trim() === "") {
    setError(nameInput, "Name is required");
  } else {
    setSuccess(nameInput);
  }
}

function checkEmail() {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailInput.value.match(emailPattern)) {
    setError(emailInput, "Enter a valid email");
  } else {
    setSuccess(emailInput);
  }
}

function checkPassword() {
  if (passwordInput.value.length < 6) {
    setError(passwordInput, "Password must be at least 6 characters");
  } else {
    setSuccess(passwordInput);
  }
}

function checkConfirmPassword() {
  if (confirmPasswordInput.value !== passwordInput.value) {
    setError(confirmPasswordInput, "Passwords do not match");
  } else {
    setSuccess(confirmPasswordInput);
  }
}
