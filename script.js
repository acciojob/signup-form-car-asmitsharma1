document.getElementById("registrationForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    let gender = document.querySelector(
        'input[name="gender"]:checked'
    )?.value;

    let brand = document.getElementById("cars").value;
    let age = Number(document.getElementById("age").value);
    let dob = document.getElementById("dob").value;
    let phone = document.getElementById("tel").value;
    let password = document.getElementById("password").value;
    let tos = document.getElementById("tos").checked;

    if (name === "") {
        alert("Enter your name");
    }
    else if (!gender) {
        alert("Select your gender");
    }
    else if (brand === "") {
        alert("Select a car brand");
    }
    else if (age <= 0) {
        alert("Enter a valid age");
    }
    else if (password.length < 8) {
        alert("Password must have at least 8 characters");
    }
    else if (!tos) {
        alert("Please accept the TOS");
    }
    else {
        alert("Registration successful!");
    }

});