// ---------- ACTIVE NAV ----------
const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
    if (link.href.includes(location.pathname.split("/").pop())) {
        link.classList.add("active");
    }
});

// ---------- COURSE LIST ----------
const courses = [
    { name: "DBMS", status: "Active" },
    { name: "Operating System", status: "Completed" },
    { name: "Java Programming", status: "Active" },
    { name: "Computer Networks", status: "Active" }
];

const container = document.querySelector("#courseList");

if (container) {
    courses.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card";

        const statusClass = course.status === "Active" ? "green" : "gray";

        card.innerHTML = `
            <h3>${course.name}</h3>
            <p class="${statusClass}">${course.status}</p>
        `;
        container.appendChild(card);
    });
}