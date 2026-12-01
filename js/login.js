
// Variables

const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const eyeIcon = document.getElementById("eyeIcon");
const remember = document.getElementById("remember");
const forgotPassword = document.getElementById("forgotPassword");
const formMessage = document.getElementById("formMessage");


// Form Validation

function validateForm(event) {

    event.preventDefault();

    email.value = email.value.trim();

    formMessage.style.color = "#b91c1c";

    if (email.value === "") {

        formMessage.textContent = "Please enter your email.";
        email.focus();

    } else if (!email.checkValidity()) {

        formMessage.textContent = "Please enter a valid email.";
        email.focus();

    } else if (password.value.trim() === "") {

        formMessage.textContent = "Please enter your password.";
        password.focus();

    } else if (password.value.length < 8) {

        formMessage.textContent = "Password must have at least 8 characters.";
        password.focus();

    } else {

        if (remember.checked === true) {

            localStorage.setItem("spotlyEmail", email.value);

        } else {

            localStorage.removeItem("spotlyEmail");

        }

        formMessage.style.color = "#15803d";
        formMessage.textContent = "Form validated successfully!";

    }

}


// Show and Hide Password

function showPassword() {

    if (password.type === "password") {

        password.type = "text";
        eyeIcon.className = "fa-regular fa-eye-slash";
        togglePassword.setAttribute("aria-label", "Hide password");

    } else {

        password.type = "password";
        eyeIcon.className = "fa-regular fa-eye";
        togglePassword.setAttribute("aria-label", "Show password");

    }

}


// Remember Me

function rememberEmail() {

    const savedEmail = localStorage.getItem("spotlyEmail");

    if (savedEmail !== null) {

        email.value = savedEmail;
        remember.checked = true;

    }

}


// Forgot Password

function resetPassword(event) {

    event.preventDefault();

    email.value = email.value.trim();

    if (email.value === "" || !email.checkValidity()) {

        formMessage.style.color = "#b91c1c";
        formMessage.textContent = "Please enter a valid email.";
        email.focus();

    } else {

        formMessage.style.color = "#650b25";
        formMessage.textContent = "Password recovery will be available soon.";

    }

}


// Clear Form Message

function clearMessage() {

    formMessage.textContent = "";

}


// Event Listeners

loginForm.noValidate = true;

loginForm.addEventListener("submit", validateForm);

togglePassword.addEventListener("click", showPassword);

forgotPassword.addEventListener("click", resetPassword);

email.addEventListener("input", clearMessage);

password.addEventListener("input", clearMessage);

rememberEmail();
