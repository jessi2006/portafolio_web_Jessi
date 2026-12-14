/* =========================================
   MENÚ MOBILE
========================================= */

const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

menuButton.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


/* Cerrar menú al hacer click */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* =========================================
   DARK MODE
========================================= */

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeButton.textContent = "☾";

    } else {

        themeButton.textContent = "☼";

    }

});


/* =========================================
   FILTRO DE PROYECTOS
========================================= */

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        /* quitar active */

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        /* agregar active al seleccionado */

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {

                card.style.display = "block";

                setTimeout(() => {

                    card.style.opacity = "1";

                }, 50);

            } else {

                card.style.opacity = "0";

                setTimeout(() => {

                    card.style.display = "none";

                }, 250);

            }

        });

    });

});


/* =========================================
   MODAL DE PROYECTOS
========================================= */

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalCategory = document.getElementById("modalCategory");


projectCards.forEach(card => {

    card.addEventListener("click", () => {

        const title = card.dataset.title;
        const description = card.dataset.description;
        const category = card.dataset.category;

        modalTitle.textContent = title;

        modalDescription.textContent = description;

        modalCategory.textContent = category.toUpperCase();

        projectModal.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


/* cerrar modal */

modalClose.addEventListener("click", closeModal);


/* cerrar haciendo click fuera */

projectModal.addEventListener("click", (event) => {

    if (event.target === projectModal) {

        closeModal();

    }

});


function closeModal() {

    projectModal.classList.remove("show");

    document.body.style.overflow = "auto";

}


/* =========================================
   ESC PARA CERRAR MODAL
========================================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeModal();

    }

});


/* =========================================
   ANIMACIÓN AL HACER SCROLL
========================================= */

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },

    {
        threshold: 0.15
    }

);


/* Observar tarjetas */

document.querySelectorAll(
    ".skill-card, .project-card, .process-item"
).forEach(element => {

    element.classList.add("scroll-animation");

    observer.observe(element);

});