const loginForm = document.getElementById("loginForm");
const googleBtn = document.getElementById("googleSign");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email === "" || password.length < 6) {
        alert("Enter valid email and password (min 6 chars)");
        return;
    }

    alert("Login successful!");
});

googleBtn.addEventListener("click", () => {
    alert("Google login successful!");
});
