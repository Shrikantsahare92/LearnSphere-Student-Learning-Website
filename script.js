// LearnSphere: small interactive features for the demo website

const courseSearch = document.getElementById("courseSearch");
const courseGrid = document.getElementById("courseGrid");
const courseCards = [...document.querySelectorAll(".course-card")];
const filterButtons = [...document.querySelectorAll(".filter")];
const courseCount = document.getElementById("courseCount");
const emptyState = document.getElementById("emptyState");
let activeFilter = "All";

function filterCourses() {
  const query = courseSearch.value.trim().toLowerCase();
  let visible = 0;

  courseCards.forEach((card) => {
    const matchesCategory = activeFilter === "All" || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.title.toLowerCase().includes(query) ||
      card.textContent.toLowerCase().includes(query);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });

  courseCount.textContent = visible;
  emptyState.hidden = visible !== 0;
}

courseSearch.addEventListener("input", filterCourses);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    filterCourses();
  });
});

// Demo action: the site does not connect to a real course platform.
document.querySelectorAll(".enroll-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const courseName = button.closest(".course-card").querySelector("h3").textContent;
    showToast(`${courseName} selected! Add real course content when you expand this project.`);
  });
});

// Daily checklist progress
const goalChecks = [...document.querySelectorAll(".goal-check")];
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

function updateProgress() {
  const completed = goalChecks.filter((checkbox) => checkbox.checked).length;
  progressText.textContent = `${completed} of ${goalChecks.length} completed`;
  progressBar.style.width = `${(completed / goalChecks.length) * 100}%`;
}

goalChecks.forEach((checkbox) => checkbox.addEventListener("change", updateProgress));

document.getElementById("resetGoals").addEventListener("click", () => {
  goalChecks.forEach((checkbox) => { checkbox.checked = false; });
  updateProgress();
  showToast("Your checklist has been reset.");
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Current date and year
const now = new Date();
document.getElementById("year").textContent = now.getFullYear();
document.getElementById("todayDate").textContent = now.toLocaleDateString("en-IN", {
  day: "2-digit", month: "short"
}).toUpperCase();

// Small accessible toast notification
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
