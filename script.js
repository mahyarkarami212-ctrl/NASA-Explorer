const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("main-navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    const navLinks = navigation.querySelectorAll("a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });
}

// ================= THEME SWITCHER =================

const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("site-theme");

// Apply saved theme
if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

if (themeToggle) {

    // Set correct icon
    if (document.body.classList.contains("light-theme")) {
        themeToggle.textContent = "☀️";
        themeToggle.setAttribute("aria-label", "Switch to dark theme");
    } else {
        themeToggle.textContent = "🌙";
        themeToggle.setAttribute("aria-label", "Switch to light theme");
    }

    // Change theme on click
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-theme");

        const isLight = document.body.classList.contains("light-theme");

        if (isLight) {
            themeToggle.textContent = "☀️";
            themeToggle.setAttribute("aria-label", "Switch to dark theme");
            localStorage.setItem("site-theme", "light");
        } else {
            themeToggle.textContent = "🌙";
            themeToggle.setAttribute("aria-label", "Switch to light theme");
            localStorage.setItem("site-theme", "dark");
        }

    });

}



// ================= GALLERY LIGHTBOX =================

const galleryImages = document.querySelectorAll(
    ".gallery-card img, .mission-card img"
);

const lightbox = document.getElementById("gallery-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");

const closeLightbox = document.getElementById("lightbox-close");
const prevImage = document.getElementById("lightbox-prev");
const nextImage = document.getElementById("lightbox-next");

if (
    galleryImages.length > 0 &&
    lightbox &&
    lightboxImage &&
    lightboxCaption &&
    closeLightbox &&
    prevImage &&
    nextImage
) {
    let currentImageIndex = 0;

    function showGalleryImage(index) {
        currentImageIndex =
            (index + galleryImages.length) % galleryImages.length;

        const selectedImage = galleryImages[currentImageIndex];

        const card = selectedImage.closest(
            ".gallery-card, .mission-card"
        );

        const title = card?.querySelector("h2, h3");

        lightboxImage.src = selectedImage.src;
        lightboxImage.alt = selectedImage.alt;

        lightboxCaption.textContent =
            title?.textContent || selectedImage.alt;
    }

    function openLightbox(index) {
        showGalleryImage(index);

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    function hideLightbox() {
        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";
    }

    galleryImages.forEach(function (image, index) {
        image.style.cursor = "zoom-in";

        image.addEventListener("click", function () {
            openLightbox(index);
        });
    });

    closeLightbox.addEventListener("click", hideLightbox);

    nextImage.addEventListener("click", function () {
        showGalleryImage(currentImageIndex + 1);
    });

    prevImage.addEventListener("click", function () {
        showGalleryImage(currentImageIndex - 1);
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            hideLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            hideLightbox();
        }

        if (event.key === "ArrowRight") {
            showGalleryImage(currentImageIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            showGalleryImage(currentImageIndex - 1);
        }
    });
}