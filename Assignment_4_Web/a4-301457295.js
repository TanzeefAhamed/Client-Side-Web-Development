document.getElementById("userForm").onsubmit = function(event) {
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let postalCode = document.getElementById("postalCode");
    let province = document.getElementById("province");
    let age = document.getElementById("age");
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");

    let valid = true;

    if (name.value.trim() === "") {
        name.setCustomValidity("Name cannot be empty");
        valid = false;
    } else {
        name.setCustomValidity("");
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
        email.setCustomValidity("Email must contain '@' and '.'");
        valid = false;
    } else {
        email.setCustomValidity("");
    }

    let postalRegex = /^[A-Z]\d[A-Z]\d[A-Z]\d$/;
    if (!postalRegex.test(postalCode.value.toUpperCase())) {
        postalCode.setCustomValidity("Postal code must be in A0A0A0 format");
        valid = false;
    } else {
        postalCode.setCustomValidity("");
    }

    if (province.value === "") {
        province.setCustomValidity("Select a province");
        valid = false;
    } else {
        province.setCustomValidity("");
    }

    if (parseInt(age.value) < 20) {
        age.setCustomValidity("Age must be at least 20");
        valid = false;
    } else {
        age.setCustomValidity("");
    }

    let passwordRegex = /^(?=.*[A-Z].*[A-Z])(?=.*\d.*\d).{5,}$/;
    if (!passwordRegex.test(password.value)) {
        password.setCustomValidity("Password must have at least 5 characters, 2 uppercase letters, and 2 digits");
        valid = false;
    } else {
        password.setCustomValidity("");
    }

    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords must match");
        valid = false;
    } else {
        confirmPassword.setCustomValidity("");
    }

    if (!valid) {
        event.preventDefault();
    }
};

document.querySelectorAll("input, select").forEach(field => {
    field.addEventListener("input", function() {
        this.setCustomValidity("");
    });
});

