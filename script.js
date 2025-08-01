const body = document.body;
const toggleButton = document.getElementById("toggle-theme");
const profileCard = document.querySelector(".profile-card");
const flipBackBtn = document.getElementById("flip-back");
const cardFront = document.querySelector(".card-front");

// Apply saved theme or default to dark
const savedTheme = localStorage.getItem("theme") || "dark-mode";
body.classList.add(savedTheme);

// Set toggle aria-pressed based on current theme
toggleButton.setAttribute("aria-pressed", savedTheme === "dark-mode" ? "true" : "false");

// Toggle dark/light mode on button click
toggleButton.addEventListener("click", (e) => {
  e.stopPropagation(); // prevent card flip on toggle click
  if (body.classList.contains("dark-mode")) {
    body.classList.replace("dark-mode", "light-mode");
    localStorage.setItem("theme", "light-mode");
    toggleButton.setAttribute("aria-pressed", "false");
  } else {
    body.classList.replace("light-mode", "dark-mode");
    localStorage.setItem("theme", "dark-mode");
    toggleButton.setAttribute("aria-pressed", "true");
  }
});

// Flip card front -> back on front click
cardFront.addEventListener("click", () => {
  profileCard.classList.add("flipped");
});

// Flip card back -> front on back button click
flipBackBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // prevent any bubbling
  profileCard.classList.remove("flipped");
});
