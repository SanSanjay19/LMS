// ---------- SIDEBAR TOGGLE ----------
const menuBtn = document.querySelector("#menuBtn");
const sidebar = document.querySelector(".sidebar");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("show");
    });
}

// ---------- ACTIVE NAVIGATION ----------
const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
    if (link.href.includes(location.pathname.split("/").pop())) {
        link.classList.add("active");
    }
});

// ---------- DASHBOARD CARDS ----------
const stats = [
    { title: "Total Courses", value: 6 },
    { title: "Assignments Due", value: 3 },
    { title: "Attendance", value: "92%" },
    { title: "GPA", value: "8.6" }
];

const statsContainer = document.querySelector("#stats");

if (statsContainer) {
    stats.forEach(stat => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<h3>${stat.title}</h3><p>${stat.value}</p>`;
        statsContainer.appendChild(card);
    });
}