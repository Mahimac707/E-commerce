document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("dropdownToggle");
  const menu = document.getElementById("dropdownMenu");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  // Dropdown toggle for mobile
  if (toggle && menu) {
    function toggleDropdown() {
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        menu.style.display = menu.style.display === "block" ? "none" : "block";
      }
    }

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleDropdown();
    });

    document.addEventListener("click", function (e) {
      const isMobile = window.innerWidth <= 768;
      if (isMobile && !toggle.contains(e.target) && !menu.contains(e.target)) {
        menu.style.display = "none";
      }
    });
  }

  // Hamburger toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // Resize cleanup
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      if (navLinks) navLinks.classList.remove("show");
      if (menu) menu.style.display = "";
    }
  });

  // Search function trigger
  const searchBtn = document.getElementById("searchBtn");
  const queryInput = document.getElementById("searchInput");

  if (searchBtn) {
    searchBtn.addEventListener("click", handleSearch);
  }

  if (queryInput) {
    queryInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        handleSearch();
      }
    });
  }

  // Search function
  function handleSearch() {
    if (queryInput && queryInput.value.trim() !== "") {
      window.location.href = `/search?query=${encodeURIComponent(queryInput.value)}`;
    }
  }
});

//card box
const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const totalCards = document.querySelectorAll('.card').length;

let index = 0;

function updateSlide() {
  slider.style.transform = `translateX(-${index * 100}%)`;
}

nextBtn.addEventListener('click', () => {
  if (index < totalCards - 1) {
    index++;
    updateSlide();
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    updateSlide();
  }
});
