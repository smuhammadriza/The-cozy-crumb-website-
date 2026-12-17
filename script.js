
// Show a backup online bakery photo if an image link cannot load.
const backupImage = "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80";

document.querySelectorAll("img").forEach(function (image) {
    image.addEventListener("error", function () {
        if (image.src !== backupImage) {
            image.src = backupImage;
        }
    });
});

// Mobile navigation menu
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });
}

// Product search and category filters
const productSearch = document.getElementById("productSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const productItems = document.querySelectorAll(".product-item");
let selectedCategory = "all";

function showProducts() {
    const searchText = productSearch ? productSearch.value.toLowerCase() : "";

    productItems.forEach(function (item) {
        const category = item.dataset.category;
        const name = item.querySelector("h3").textContent.toLowerCase();
        const matchesCategory = selectedCategory === "all" || category === selectedCategory;
        const matchesSearch = name.includes(searchText);

        item.style.display = matchesCategory && matchesSearch ? "" : "none";
    });
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.filter;
        showProducts();
    });
});

if (productSearch) {
    productSearch.addEventListener("input", showProducts);
}

// Gallery image lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const galleryImages = document.querySelectorAll(".gallery-image");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(function (image) {
    image.addEventListener("click", function () {
        lightboxImage.src = image.src;
        lightbox.classList.add("show");
    });
});

if (closeLightbox) {
    closeLightbox.addEventListener("click", function () {
        lightbox.classList.remove("show");
    });
}

if (lightbox) {
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            lightbox.classList.remove("show");
        }
    });
}

// Simple contact form validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {
            formMessage.textContent = "Please complete all fields.";
            formMessage.className = "error";
        } else if (!email.includes("@") || !email.includes(".")) {
            formMessage.textContent = "Please enter a valid email address.";
            formMessage.className = "error";
        } else {
            formMessage.textContent = "Thank you! Your message has been received.";
            formMessage.className = "success";
            contactForm.reset();
        }
    });
}
