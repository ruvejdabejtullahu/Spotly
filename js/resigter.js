// Register Form

const registerForm = document.getElementById("registerForm");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const formMessage = document.getElementById("formMessage");


// Account Type

const accountTypes = document.querySelectorAll(
    'input[name="accountType"]'
);

const businessFields = document.getElementById("businessFields");
const businessName = document.getElementById("businessName");
const businessCategory = document.getElementById("businessCategory");


function updateAccountType() {

    const selectedType = document.querySelector(
        'input[name="accountType"]:checked'
    ).value;

    if (selectedType === "business") {

        businessFields.hidden = false;

        businessName.disabled = false;
        businessCategory.disabled = false;

        businessName.required = true;
        businessCategory.required = true;

    } else {

        businessFields.hidden = true;

        businessName.disabled = true;
        businessCategory.disabled = true;

        businessName.required = false;
        businessCategory.required = false;

    }

    formMessage.textContent = "";

}


for (let i = 0; i < accountTypes.length; i++) {

    accountTypes[i].addEventListener("change", function () {

        updateAccountType();

    });

}


// Register Your Business

const params = new URLSearchParams(window.location.search);

if (params.get("type") === "business") {

    document.querySelector(
        'input[name="accountType"][value="business"]'
    ).checked = true;

}

updateAccountType();


// Show and Hide Password

const togglePassword = document.getElementById("togglePassword");
const eyeIcon = document.getElementById("eyeIcon");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");

        togglePassword.setAttribute("aria-label", "Hide password");

    } else {

        password.type = "password";

        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");

        togglePassword.setAttribute("aria-label", "Show password");

    }

});


// Show and Hide Confirm Password

const toggleConfirmPassword = document.getElementById(
    "toggleConfirmPassword"
);

const confirmEyeIcon = document.getElementById("confirmEyeIcon");

toggleConfirmPassword.addEventListener("click", function () {

    if (confirmPassword.type === "password") {

        confirmPassword.type = "text";

        confirmEyeIcon.classList.remove("fa-eye");
        confirmEyeIcon.classList.add("fa-eye-slash");

        toggleConfirmPassword.setAttribute(
            "aria-label",
            "Hide confirm password"
        );

    } else {

        confirmPassword.type = "password";

        confirmEyeIcon.classList.remove("fa-eye-slash");
        confirmEyeIcon.classList.add("fa-eye");

        toggleConfirmPassword.setAttribute(
            "aria-label",
            "Show confirm password"
        );

    }

});


// Form Validation

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    formMessage.className = "form-message error";


    // Check Empty Fields

    if (
        firstName.value.trim() === "" ||
        lastName.value.trim() === "" ||
        email.value.trim() === "" ||
        password.value === "" ||
        confirmPassword.value === ""
    ) {

        formMessage.textContent =
            "Please fill in all required fields.";

        return;

    }


    // Validate Email

    if (!email.validity.valid) {

        formMessage.textContent =
            "Please enter a valid email address.";

        return;

    }


    // Validate Business Information

    if (!businessFields.hidden) {

        if (
            businessName.value.trim() === "" ||
            businessCategory.value === ""
        ) {

            formMessage.textContent =
                "Please complete your business information.";

            return;

        }

    }


    // Validate Password Length

    if (password.value.length < 8) {

        formMessage.textContent =
            "Password must contain at least 8 characters.";

        return;

    }


    // Confirm Password

    if (password.value !== confirmPassword.value) {

        formMessage.textContent =
            "Passwords do not match.";

        return;

    }


    // Successful Validation

    formMessage.className = "form-message success";

    formMessage.textContent =
        "Form validated successfully. Account registration will be available in a future version.";

});