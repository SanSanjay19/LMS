// ---------- ALERT FUNCTION ----------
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

// ---------- ASSIGNMENT DATA ----------
const assignments = [
    { title: "JS Project", due: "2026-02-18", status: "Pending" },
    { title: "DBMS Record", due: "2026-02-10", status: "Pending" },
    { title: "OS Quiz", due: "2026-02-12", status: "Submitted" }
];

const list = document.querySelector("#assignmentList");

if (list) {
    assignments.forEach((a, index) => {
        const today = new Date();
        const dueDate = new Date(a.due);

        if (a.status === "Pending" && today > dueDate) {
            a.status = "Late";
        }

        const item = document.createElement("div");
        item.className = "assignment";

        item.innerHTML = `
            <h4>${a.title}</h4>
            <p>Status: <span id="status-${index}">${a.status}</span></p>
            <button id="btn-${index}" ${a.status !== "Pending" ? "disabled" : ""}>
                Submit Assignment
            </button>
        `;

        list.appendChild(item);
    });
}

// ---------- SUBMIT BUTTON ----------
document.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON" && e.target.id.includes("btn")) {
        const btn = e.target;
        const status = btn.parentElement.querySelector("span");

        status.textContent = "Submitted";
        status.style.color = "green";

        btn.textContent = "Submitted ✔";
        btn.disabled = true;

        showAlert("Assignment Submitted Successfully!");
    }
});