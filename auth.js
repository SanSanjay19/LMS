// ---------- GLOBAL ALERT FUNCTION ----------
function showAlert(message) {
    const alertBox = document.createElement("div");
    alertBox.className = "alert";
    alertBox.textContent = message;
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.remove(), 3000);
}

// ---------- LOGIN VALIDATION ----------
const loginForm = document.querySelector("#loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const username = document.querySelector("#username").value.trim();
        const password = document.querySelector("#password").value.trim();
        const errorMsg = document.querySelector("#errorMsg");

        if (username === "" || password === "") {
            errorMsg.textContent = "Please fill all fields!";
            errorMsg.style.color = "red";
            return;
        }

        showAlert("Login Successful 🎉");
        setTimeout(() => window.location.href = "dashboard.html", 1000);
    });
}