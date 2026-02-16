// ---------- ALERT ----------
function showAlert(message) {
    const alertBox = document.createElement("div");
    alertBox.className = "alert";
    alertBox.textContent = message;
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.remove(), 3000);
}

// ---------- ACTIVE NAV ----------
const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
    if (link.href.includes(location.pathname.split("/").pop())) {
        link.classList.add("active");
    }
});

// ---------- EDIT PROFILE ----------
const editBtn = document.querySelector("#editBtn");
const inputs = document.querySelectorAll(".profile input");

if (editBtn) {
    editBtn.addEventListener("click", () => {
        const editing = editBtn.textContent === "Edit Profile";

        inputs.forEach(input => input.disabled = !editing);

        editBtn.textContent = editing ? "Save" : "Edit Profile";

        if (!editing) showAlert("Profile Updated Successfully!");
    });
}