function setAccountType(type) {
  var accountTypeInput = document.getElementById("accountType");
  var customerBtn = document.getElementById("customerBtn");
  var businessBtn = document.getElementById("businessBtn");

  accountTypeInput.value = type;

  if (type === "customer") {
    customerBtn.classList.add("active");
    businessBtn.classList.remove("active");
  } else {
    businessBtn.classList.add("active");
    customerBtn.classList.remove("active");
  }
}

function togglePassword(inputId, btnElement) {
  var input = document.getElementById(inputId);

  if (input.type === "password") {
    input.type = "text";
    if (btnElement) {
      btnElement.textContent = "Hide";
    }
  } else {
    input.type = "password";
    if (btnElement) {
      btnElement.textContent = "Show";
    }
  }
}

var registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
      event.preventDefault();
      alert("Passwords do not match!");
    }
  });
}