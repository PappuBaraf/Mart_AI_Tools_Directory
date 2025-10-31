document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Element Selectors ---
  const mainContent = document.getElementById("main-content");
  const categorySelect = document.getElementById("category-select");
  const toolSearch = document.getElementById("tool-search");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const themeToggle = document.getElementById("theme-toggle");

  // Auth and Modal Selectors
  const loginBtn = document.getElementById("login-btn");
  const mobileLoginBtn = document.getElementById("mobile-login-btn");
  const authModal = document.getElementById("auth-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const authContent = document.getElementById("auth-content");

  // Favorites Selectors
  const favoritesBtn = document.getElementById("favorites-btn");
  const mobileFavoritesBtn = document.getElementById("mobile-favorites-btn");

  // --- State Management ---
  let allCategories = [];
  let currentFilter = "all";
  let searchTerm = "";
  let showAllCategories = {}; // For "Show More/Less" state per category

  let userFavorites = JSON.parse(localStorage.getItem('userFavorites')) || [];
  let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  // --- Data Loading & Initial Setup ---
  async function loadLinks() {
    try {
      const response = await fetch("links.json");
      if (!response.ok) throw new Error('Network response was not ok.');
      const data = await response.json();
      allCategories = data.categories;
      renderCategoryFilters(allCategories);
      applyFilters(); // Initial render
    } catch (error) {
      console.error("Error loading links:", error);
      mainContent.innerHTML = `<p class="text-center text-red-500">Failed to load AI tools. Please try again later.</p>`;
    }
  }

  function renderCategoryFilters(categories) {
    if (!categorySelect) return;
    const total = categories.reduce((sum, cat) => sum + cat.links.length, 0);
    categorySelect.innerHTML =
      `<option value="all">All Categories (${total})</option>` +
      categories
        .map(category => `<option value="${category.name}">${category.icon} ${category.name} (${category.links.length})</option>`)
        .join("");
  }

  // --- Rendering Logic (MERGED) ---
  function renderLinks(categories) {
    mainContent.innerHTML = "";
    if (categories.length === 0) {
      mainContent.innerHTML = `<p class="text-center" style="color: var(--text-tertiary);">No tools found matching your criteria.</p>`;
      return;
    }

    categories.forEach((category) => {
      const categoryDiv = document.createElement("div");
      categoryDiv.className = "mb-12";
      categoryDiv.setAttribute("data-category", category.name);

      const isExpanded = showAllCategories[category.name] || false;
      const linksToShow = isExpanded ? category.links : category.links.slice(0, 6);

      categoryDiv.innerHTML = `
        <div class="flex items-center space-x-4 mb-6">
          <span class="text-3xl">${category.icon}</span>
          <h2 class="text-2xl font-bold" style="color: var(--text-primary);">${category.name}</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${linksToShow.map(link => {
            const isFavorited = userFavorites.includes(link.id);
            return `
            <div class="rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border flex flex-col hover:border-blue-400 card-hover group"
                 style="background-color: var(--card-bg); border-color: var(--card-border);"
                 data-id="${link.id}">
              <div class="flex-grow">
                <div class="flex items-start justify-between mb-3">
                  <h3 class="text-lg font-semibold group-hover:text-blue-600 transition-colors" style="color: var(--text-primary);">${link.title}</h3>
                  <button class="favorite-btn text-xl transition-transform duration-200 hover:scale-110" aria-label="Toggle Favorite" style="color: ${isFavorited ? '#ef4444' : 'var(--text-tertiary)'};">
                    <i class="fas fa-heart"></i>
                  </button>
                </div>
                <p class="text-sm leading-relaxed" style="color: var(--text-secondary);">${link.description}</p>
              </div>
              <div class="flex items-center justify-between mt-4 pt-4 border-t" style="border-color: var(--border-color);">
                <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-md font-medium hover:bg-blue-100">
                  Visit <i class="fas fa-external-link-alt ml-1 text-xs"></i>
                </a>
                ${link.isFree ? `<span class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">Free</span>` : ''}
              </div>
            </div>`;
          }).join("")}
        </div>
        ${category.links.length > 6 ? `
        <div class="text-center mt-6">
          <button class="show-more-btn bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-300"
                  style="background-color: var(--bg-tertiary); color: var(--text-secondary);"
                  data-action="${isExpanded ? "show-less" : "show-more"}" onclick="toggleCategory('${category.name}')">
            ${isExpanded ? "Show Less" : "Show More"}
          </button>
        </div>` : ""}
      `;
      mainContent.appendChild(categoryDiv);
    });
  }

  // --- Filtering Logic (NEW) ---
  function applyFilters() {
    let categoriesToUse = allCategories;
    if (currentFilter !== "all") {
      categoriesToUse = allCategories.filter((c) => c.name === currentFilter);
    }

    const term = searchTerm.trim().toLowerCase();
    let filtered = categoriesToUse.map((cat) => {
      if (!term) return cat;
      const filteredLinks = cat.links.filter(
        (link) =>
        link.title.toLowerCase().includes(term) ||
        (link.description && link.description.toLowerCase().includes(term))
      );
      return { ...cat, links: filteredLinks };
    }).filter((cat) => cat.links && cat.links.length > 0);

    renderLinks(filtered);
  }

  // --- Authentication Logic (EXISTING) ---
  function updateUIForLoginState() {
    if (isLoggedIn) {
      loginBtn.textContent = 'Logout';
      mobileLoginBtn.innerHTML = `<i class="fas fa-sign-out-alt mr-3"></i>Logout`;
      favoritesBtn.style.display = 'inline-block';
      mobileFavoritesBtn.style.display = 'block';
    } else {
      loginBtn.textContent = 'Login';
      mobileLoginBtn.innerHTML = `<i class="fas fa-sign-in-alt mr-3"></i>Login`;
      favoritesBtn.style.display = 'none';
      mobileFavoritesBtn.style.display = 'none';
    }
  }

  function showLoginForm() {
    authContent.innerHTML = `
      <h2 class="text-2xl font-bold text-center mb-6" style="color: var(--text-primary);">Login</h2>
      <form id="login-form">
        <div class="mb-4">
          <label for="email" class="block mb-2 text-sm font-medium" style="color: var(--text-secondary);">Email</label>
          <input type="email" id="email" class="w-full p-3 rounded-lg border-2" style="background-color: var(--bg-secondary); border-color: var(--border-color);" required placeholder="user@example.com">
        </div>
        <div class="mb-6">
          <label for="password" class="block mb-2 text-sm font-medium" style="color: var(--text-secondary);">Password</label>
          <input type="password" id="password" class="w-full p-3 rounded-lg border-2" style="background-color: var(--bg-secondary); border-color: var(--border-color);" required placeholder="••••••••">
        </div>
        <button type="submit" class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">Login</button>
      </form>
    `;
    authModal.classList.remove('hidden');
    document.getElementById('login-form').addEventListener('submit', handleLogin);
  }

  function handleLogin(e) {
    e.preventDefault();
    isLoggedIn = true;
    localStorage.setItem('isLoggedIn', 'true');
    updateUIForLoginState();
    closeModal();
    applyFilters(); // Re-render to show correct favorite states
  }

  function handleLogout() {
    isLoggedIn = false;
    localStorage.removeItem('isLoggedIn');
    userFavorites = []; // Clears favorites on logout
    localStorage.removeItem('userFavorites');
    updateUIForLoginState();
    applyFilters();
  }

  function handleAuthClick() {
    if (isLoggedIn) handleLogout();
    else showLoginForm();
  }

  function closeModal() {
    authModal.classList.add('hidden');
  }

  // --- Favorites Logic (ADAPTED) ---
  function toggleFavorite(e) {
    if (!isLoggedIn) {
      showLoginForm();
      return;
    }
    const card = e.target.closest('.card-hover');
    if (!card) return;

    const toolId = parseInt(card.dataset.id);
    const heartButton = card.querySelector('.favorite-btn');

    const index = userFavorites.indexOf(toolId);
    if (index > -1) {
      userFavorites.splice(index, 1);
      heartButton.style.color = 'var(--text-tertiary)';
    } else {
      userFavorites.push(toolId);
      heartButton.style.color = '#ef4444';
    }
    localStorage.setItem('userFavorites', JSON.stringify(userFavorites));
  }

  function showFavorites() {
    if (!isLoggedIn) {
      showLoginForm();
      return;
    }
    const favoriteCategories = allCategories.map(category => {
      const favoritedLinks = category.links.filter(link => userFavorites.includes(link.id));
      return { ...category, links: favoritedLinks };
    }).filter(category => category.links.length > 0);

    renderLinks(favoriteCategories);
    // You could add a heading like "My Favorites" here if desired.
  }

  // --- Theme, Menu & Helper Functions (NEW/IMPROVED) ---
  window.toggleCategory = (categoryName) => {
    showAllCategories[categoryName] = !showAllCategories[categoryName];
    applyFilters();
  };
  
  // Back to top button
  window.onscroll = function() {
    if (document.body.scrollTop > 150 || document.documentElement.scrollTop > 150) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  };

  function initializeTheme() {
    if (!themeToggle) return;
    const applyTheme = (theme) => {
      if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.checked = true;
      } else {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.checked = false;
      }
    };
    
    const storedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');
    applyTheme(initialTheme);
    
    themeToggle.addEventListener('change', () => {
      const newTheme = themeToggle.checked ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }


  // --- Event Listeners & Initialization ---
  function init() {
    initializeTheme();
    loadLinks();
    updateUIForLoginState();

    // Filter and search listeners
    toolSearch.addEventListener("input", (e) => {
      searchTerm = e.target.value;
      applyFilters();
    });
    categorySelect.addEventListener("change", (e) => {
      currentFilter = e.target.value;
      applyFilters();
    });

    // Auth listeners
    loginBtn.addEventListener('click', handleAuthClick);
    mobileLoginBtn.addEventListener('click', handleAuthClick);
    closeModalBtn.addEventListener('click', closeModal);
    authModal.addEventListener('click', (e) => {
      if (e.target === authModal) closeModal();
    });

    // Favorites listeners
    mainContent.addEventListener('click', (e) => {
      if (e.target.closest('.favorite-btn')) {
        toggleFavorite(e);
      }
    });
    favoritesBtn.addEventListener('click', showFavorites);
    mobileFavoritesBtn.addEventListener('click', showFavorites);

    // Back to top listener
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  init();
});