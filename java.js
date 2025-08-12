const submitBtn = document.getElementById('submitBtn');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const paswordError = document.getElementById('paswordError');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (validateName() && validateEmail() && validatePassword()) {
        alert("Form is submitted successfully.");
    }
});

function validateName() {
    let name = document.getElementById('name').value;

    if (name.length === 0) {
        nameError.innerHTML = "Name is required";
        return false;
    }
    if (!name.match(/^[A-Za-z]+(\s[A-Za-z]+)+$/)) {
        nameError.innerHTML = "Write your full name!";
        return false;
    }
    nameError.innerHTML = "";
    return true;
}

function validateEmail() {
    let email = document.getElementById('email').value;

    if (email.length === 0) {
        emailError.innerHTML = "Email is required";
        return false;
    }
    if (!email.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)) {
        emailError.innerHTML = "Enter a valid email!";
        return false;
    }
    emailError.innerHTML = "";
    return true;
}

function validatePassword() {
    let pasword = document.getElementById('password').value;

    if (pasword.length === 0) {
        paswordError.innerHTML = "Password is required";
        return false;
    }
    if (pasword.length < 8) {
        paswordError.innerHTML = "At least 8 characters required";
        return false;
    }
    paswordError.innerHTML = "";
    return true;
}
