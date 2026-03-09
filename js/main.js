// ============================================
// MOBILE NAVIGATION TOGGLE
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }

  // Close menu when a link is clicked
  const navLinks = document.querySelectorAll(".nav-menu a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
});

// ============================================
// ACCORDION FUNCTIONALITY
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const accordionItems = document.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    if (header) {
      header.addEventListener("click", function () {
        // Close all other items
        accordionItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
          }
        });

        // Toggle current item
        item.classList.toggle("active");
      });
    }
  });

  // Open first accordion item by default (FAQ page)
  if (accordionItems.length > 0) {
    accordionItems[0].classList.add("active");
  }
});

// ============================================
// TABS FUNCTIONALITY
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const tabButtons = document.querySelectorAll(".tab-button");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons and contents
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      // Add active class to clicked button and corresponding content
      button.classList.add("active");
      tabContents[index].classList.add("active");
    });
  });

  // Set first tab as active by default if there are tabs
  if (tabButtons.length > 0 && tabContents.length > 0) {
    tabButtons[0].classList.add("active");
    tabContents[0].classList.add("active");
  }
});

// ============================================
// FORM VALIDATION
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.querySelector("#contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Clear previous messages
      const successMessage = contactForm.querySelector(".form-success");
      if (successMessage) {
        successMessage.classList.remove("show");
      }

      // Reset form errors
      const formGroups = contactForm.querySelectorAll(".form-group");
      formGroups.forEach((group) => {
        group.classList.remove("error");
      });

      // Get form fields
      const nameInput = contactForm.querySelector('input[name="name"]');
      const emailInput = contactForm.querySelector('input[name="email"]');
      const subjectInput = contactForm.querySelector('input[name="subject"]');
      const messageInput = contactForm.querySelector('textarea[name="message"]');

      let isValid = true;

      // Validate name
      if (!nameInput || nameInput.value.trim() === "") {
        showFieldError(nameInput, "الاسم مطلوب");
        isValid = false;
      }

      // Validate email
      if (!emailInput || emailInput.value.trim() === "") {
        showFieldError(emailInput, "البريد الإلكتروني مطلوب");
        isValid = false;
      } else if (!isValidEmail(emailInput.value)) {
        showFieldError(emailInput, "البريد الإلكتروني غير صحيح");
        isValid = false;
      }

      // Validate subject
      if (!subjectInput || subjectInput.value.trim() === "") {
        showFieldError(subjectInput, "الموضوع مطلوب");
        isValid = false;
      }

      // Validate message
      if (!messageInput || messageInput.value.trim() === "") {
        showFieldError(messageInput, "الرسالة مطلوبة");
        isValid = false;
      }

      // If valid, show success message
      if (isValid) {
        if (successMessage) {
          successMessage.classList.add("show");
        }
        // Reset form fields
        contactForm.reset();

        // Hide success message after 5 seconds
        setTimeout(function () {
          if (successMessage) {
            successMessage.classList.remove("show");
          }
        }, 5000);
      }
    });
  }

  function showFieldError(field, message) {
    if (field) {
      const formGroup = field.closest(".form-group");
      if (formGroup) {
        formGroup.classList.add("error");
        const errorElement = formGroup.querySelector(".form-error");
        if (errorElement) {
          errorElement.textContent = message;
        }
      }
    }
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
});

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const searchBox = document.querySelector(".search-box");
  if (searchBox) {
    const searchInput = searchBox.querySelector("input");
    const searchButton = searchBox.querySelector("button");

    if (searchButton) {
      searchButton.addEventListener("click", function () {
        performSearch();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
          performSearch();
        }
      });
    }
  }

  function performSearch() {
    const searchInput = document.querySelector(".search-box input");
    if (searchInput) {
      const query = searchInput.value.toLowerCase();
      const faqItems = document.querySelectorAll(".accordion-item");

      if (faqItems.length > 0) {
        faqItems.forEach((item) => {
          const header = item.querySelector(".accordion-header");
          if (header) {
            const text = header.textContent.toLowerCase();
            if (query === "" || text.includes(query)) {
              item.style.display = "block";
            } else {
              item.style.display = "none";
            }
          }
        });
      }
    }
  }
});

// ============================================
// GALLERY FILTER (if gallery exists)
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-button");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      button.classList.add("active");

      const filter = button.getAttribute("data-filter");

      // Filter gallery items
      galleryItems.forEach((item) => {
        if (filter === "all" || item.getAttribute("data-category") === filter) {
          item.style.display = "block";
          setTimeout(() => {
            item.style.opacity = "1";
          }, 0);
        } else {
          item.style.opacity = "0";
          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      });
    });
  });

  // Set first filter button as active by default
  if (filterButtons.length > 0) {
    filterButtons[0].classList.add("active");
  }
});

// ============================================
// LIGHTBOX (for gallery images)
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const galleryImages = document.querySelectorAll(".gallery-item img");
  const lightbox = document.querySelector(".lightbox");

  if (lightbox) {
    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const closeButton = lightbox.querySelector(".lightbox-close");

    galleryImages.forEach((img) => {
      img.addEventListener("click", function () {
        lightboxImage.src = img.src;
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
      });
    });

    if (closeButton) {
      closeButton.addEventListener("click", function () {
        lightbox.classList.remove("active");
        document.body.style.overflow = "auto";
      });
    }

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    });
  }
});

// ============================================
// PAGINATION
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const paginationItems = document.querySelectorAll(".pagination-item");

  paginationItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active class from all items
      paginationItems.forEach((btn) => btn.classList.remove("active"));

      // Add active class to clicked item
      item.classList.add("active");

      // Handle pagination logic (this would typically fetch/load more content)
      const page = item.getAttribute("data-page");
      if (page) {
        console.log("Navigate to page: " + page);
      }
    });
  });

  // Set first pagination item as active by default
  if (paginationItems.length > 0) {
    paginationItems[0].classList.add("active");
  }
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && href !== "#!") {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });
});

// ============================================
// ACTIVE NAVIGATION LINK
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".nav-menu a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
});
