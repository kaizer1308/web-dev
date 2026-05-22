const body = document.body;
const themeButton = document.querySelector("[data-theme-toggle]");
const menuButton = document.querySelector("[data-menu-toggle]");
const navLinks = document.querySelector("[data-nav-links]");

function applySavedTheme() {
  const savedTheme = localStorage.getItem("cs2Theme");

  if (savedTheme === "light") {
    body.classList.add("light-theme");
    if (themeButton) {
      themeButton.textContent = "☀";
      themeButton.setAttribute("aria-label", "Use dark theme");
    }
  }
}

function toggleTheme() {
  body.classList.toggle("light-theme");
  const isLight = body.classList.contains("light-theme");
  localStorage.setItem("cs2Theme", isLight ? "light" : "dark");

  if (themeButton) {
    themeButton.textContent = isLight ? "☀" : "☾";
    themeButton.setAttribute("aria-label", isLight ? "Use dark theme" : "Use light theme");
  }
}

function setupMobileMenu() {
  if (!menuButton || !navLinks) {
    return;
  }

  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupRoleTips() {
  const tipBox = document.querySelector("[data-role-tip]");
  const roleButtons = document.querySelectorAll("[data-role]");

  if (!tipBox || roleButtons.length === 0) {
    return;
  }

  const tips = {
    entry: "Entry players go first into a site. They take the biggest risk and create space for the team.",
    support: "Support players throw flashes, smokes and molotovs so team mates can take better fights.",
    awper: "The AWPer holds long angles and punishes players who peek without utility.",
    lurker: "Lurkers move away from the main group, listen for rotations and find timing gaps."
  };

  roleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      roleButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      tipBox.textContent = tips[button.dataset.role];
    });
  });
}

function setupQuiz() {
  const quizButtons = document.querySelectorAll("[data-quiz-answer]");
  const result = document.querySelector("[data-quiz-result]");

  if (!result || quizButtons.length === 0) {
    return;
  }

  quizButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const correct = button.dataset.quizAnswer === "correct";
      result.textContent = correct
        ? "Correct. Utility is often used before entering a bombsite."
        : "Not quite. A strong execute normally starts with utility such as smoke and flash grenades.";
      result.style.color = correct ? "var(--accent-strong)" : "var(--orange)";
    });
  });
}

function setupMapFilters() {
  const filterButtons = document.querySelectorAll("[data-map-filter]");
  const mapCards = document.querySelectorAll("[data-map-type]");

  if (filterButtons.length === 0 || mapCards.length === 0) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.mapFilter;
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      mapCards.forEach((card) => {
        const showCard = filter === "all" || card.dataset.mapType === filter;
        card.hidden = !showCard;
      });
    });
  });
}

function setupScoreBars() {
  const scoreBars = document.querySelectorAll("[data-score]");

  scoreBars.forEach((bar) => {
    const score = Number(bar.dataset.score);
    const fill = bar.querySelector("span");

    if (fill) {
      fill.style.width = `${score}%`;
    }
  });
}

function setupReviewForm() {
  const form = document.querySelector("[data-review-form]");
  const list = document.querySelector("[data-review-list]");
  const message = document.querySelector("[data-form-message]");

  if (!form || !list || !message) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get("name").toString().trim();
    const rating = formData.get("rating").toString();
    const comment = formData.get("comment").toString().trim();

    if (!name || !comment) {
      message.textContent = "Please add your name and a short comment.";
      message.style.color = "var(--orange)";
      return;
    }

    const review = document.createElement("article");
    const reviewer = document.createElement("strong");
    const score = document.createElement("span");
    const reviewText = document.createElement("p");

    review.className = "review-item";
    reviewer.textContent = name;
    score.textContent = `${rating}/5`;
    reviewText.textContent = comment;
    review.append(reviewer, score, reviewText);
    list.prepend(review);
    form.reset();
    message.textContent = "Your local review was added to the page.";
    message.style.color = "var(--accent-strong)";
  });
}

applySavedTheme();
if (themeButton) {
  themeButton.addEventListener("click", toggleTheme);
}
setupMobileMenu();
setupRoleTips();
setupQuiz();
setupMapFilters();
setupScoreBars();
setupReviewForm();
