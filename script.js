const projects = [
  {
    id: 1,
    name: "Kopi Senja",
    desc: "Coffee shop site with menu search, size options, cart, order form, dark mode, and WhatsApp checkout.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://kopi-senja-pearl.vercel.app",
    github: "https://github.com/fadlydjannatin-droid/kopi-senja",
    image: "screenshots/kopisenja.png",
  },
  {
    id: 2,
    name: "Profile Card",
    desc: "A simple and elegant profile card design that showcases personal information, social media links, and a profile picture.",
    tech: ["HTML", "CSS"],
    live: "https://profile-card-henna-eight.vercel.app",
    github: "https://github.com/fadlydjannatin-droid/Profile-Card",
    image: "screenshots/profilecard.png",
  },
  {
    id: 3,
    name: "Laundry Fast & Clean",
    desc: "Laundry service landing page with a live price calculator, Fast Wash express option, and WhatsApp ordering.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://laundry-fast-clean.vercel.app",
    github: "https://github.com/fadlydjannatin-droid/laundry-fast-clean",
    image: "screenshots/laundry.png",
  },
  {
    id: 4,
    name: "Kopi Senja POS",
    desc: "Cashier app for a coffee shop: pick drinks and sizes, calculate total and change, and review today's sales and past transactions, all saved in the browser.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://kopi-senja-pos-omega.vercel.app/",
    github: "https://github.com/fadlydjannatin-droid/kopi-senja-pos",
    image: "screenshots/kopi-senja-pos.png",
  },
];

function renderProjects() {
  const grid = document.getElementById("projectGrid");
  grid.innerHTML = "";

  projects.forEach(function (project) {
    grid.innerHTML += `
      <div class="project-card">
        <img src="${project.image}" alt="Screenshot of ${project.name}" />
        <h3>${project.name}</h3>
        <p>${project.desc}</p>
        <div class="tags">
        ${project.tech
          .map(function (t) {
            return `<span class="tag">${t}</span>`;
          })
          .join("")}
        </div>
        <div class="links">
          <a href="${project.live}" target="_blank" rel="noopener noreferrer">Live Demo</a>
          <a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    `;
  });
}

renderProjects();

function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}

//tutup menu saat klik di luar menu
document.addEventListener("click", function (event) {
  const navLinks = document.querySelector(".nav-links");
  const hamburger = document.querySelector(".hamburger");
  const path = event.composedPath();

  if (!path.includes(navLinks) && !path.includes(hamburger)) {
    navLinks.classList.remove("active");
  }
});

//tutup menu saat salah satu link diklik
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    document.querySelector(".nav-links").classList.remove("active");
  });
});

function updateThemeIcon() {
  const icon = document.getElementById("theme-icon");
  const dark = document.body.classList.contains("dark");
  icon.classList.toggle("fa-sun", dark);
  icon.classList.toggle("fa-moon", !dark);
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
  updateThemeIcon();
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
updateThemeIcon();
