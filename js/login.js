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

    formMessage.style.color = "red";

    if (email.value.trim() === "") {

        formMessage.textContent = "Please enter your email.";

    } else if (!email.checkValidity()) {

        formMessage.textContent = "Please enter a valid email.";

    } else if (password.value === "") {

        formMessage.textContent = "Please enter your password.";

    } else if (password.value.length < 8) {

        formMessage.textContent = "Password must have at least 8 characters.";

    } else {

        if (remember.checked === true) {

            localStorage.setItem("spotlyEmail", email.value);

        } else {

            localStorage.removeItem("spotlyEmail");

        }

        formMessage.style.color = "green";
        formMessage.textContent = "Form validated successfully!";

    }

}


// Show and Hide Password

function showPassword() {

    if (password.type === "password") {

        password.type = "text";
        eyeIcon.className = "fa-solid fa-eye-slash";
        togglePassword.setAttribute("aria-label", "Hide password");

    } else {

        password.type = "password";
        eyeIcon.className = "fa-solid fa-eye";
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

    if (email.value.trim() === "" || !email.checkValidity()) {

        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email.";

    } else {

        formMessage.style.color = "#650b25";
        formMessage.textContent = "Password recovery will be available soon.";

    }

}


// Event Listeners

loginForm.noValidate = true;

loginForm.addEventListener("submit", validateForm);

togglePassword.addEventListener("click", showPassword);

forgotPassword.addEventListener("click", resetPassword);

rememberEmail();
