document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll("#filterButtons button");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("active", "btn-dark");
        b.classList.add("btn-outline-dark");
      });
      btn.classList.add("active", "btn-dark");
      btn.classList.remove("btn-outline-dark");

      const filterValue = btn.getAttribute("data-filter");

      projectItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          item.classList.remove("d-none");
        } else {
          item.classList.add("d-none");
        }
      });
    });
  });

  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  if (contactForm && formAlert) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formAlert.classList.remove("d-none");
      contactForm.reset();
    });
  }
});