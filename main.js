const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".navbar nav");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector("[data-theme-icon]");
const root = document.documentElement;

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
}
updateThemeIcon();

menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  nav?.classList.toggle("open");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

themeToggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  localStorage.setItem("theme", nextTheme);
  updateThemeIcon();
});

function updateThemeIcon() {
  if (!themeIcon) return;
  themeIcon.textContent = root.dataset.theme === "dark" ? "🌙" : "🌞";
}

// 스크롤에 따라 활성 메뉴 항목 업데이트
function updateActiveNav() {
  const sections = document.querySelectorAll(".snap-section[id]");
  const navLinks = document.querySelectorAll(".navbar nav a");
  
  let currentSection = "";
  
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const scrollPosition = window.scrollY + 150; // 헤더 높이 고려
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });
  
  // home 섹션 처리
  if (window.scrollY < 100) {
    currentSection = "home";
  }
  
  navLinks.forEach((link) => {
    link.classList.remove("active");
    const href = link.getAttribute("href");
    if (href === `#${currentSection}` || (currentSection === "home" && href === "#home")) {
      link.classList.add("active");
    }
  });
}

// 스크롤 이벤트 리스너
window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);
