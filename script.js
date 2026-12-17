
/* =========================================
   KAVOD PIXEL PRODUCTION
   MAIN JAVASCRIPT FILE
========================================= */


/* 1. MOBILE NAVIGATION MENU */

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


/* 2. CLOSE MOBILE MENU AFTER CLICKING A LINK */

const navigationLinks = document.querySelectorAll(".navbar a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbar && menuToggle) {

            navbar.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";

        }

    });

});


/* 3. AUTOMATIC FOOTER YEAR */

const footer = document.querySelector(".footer");

if (footer) {

    const copyright = footer.querySelector(".footer-bottom p:first-child");

    if (copyright) {

        copyright.innerHTML =
            `&copy; ${new Date().getFullYear()} Kavod Pixel Production. All Rights Reserved.`;

    }

}


/* 4. HEADER SCROLL EFFECT */

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {

    if (header) {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

});


/* 5. WEBSITE LOADED MESSAGE */

console.log("Kavod Pixel Production website loaded successfully.");


/* 6. BOOKING FORM - WHATSAPP */

const bookingForm = document.getElementById("booking-form");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const formData = new FormData(bookingForm);

        const message = `
NEW BOOKING ENQUIRY - KAVOD PIXEL PRODUCTION

Full Name: ${formData.get("Full Name")}
Phone Number: ${formData.get("Phone Number")}
Email: ${formData.get("email") || "Not provided"}

Service Required: ${formData.get("Service Required")}
Event Date: ${formData.get("Event Date") || "Not specified"}
Event Location: ${formData.get("Event Location") || "Not specified"}
Estimated Budget: ${formData.get("Estimated Budget") || "Not specified"}

Project Details:
${formData.get("Project Details") || "No additional details"}
        `;

        const whatsappURL =
            "https://wa.me/254719253504?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

    });

}



/* KAVOD WEDDING GALLERY LIGHTBOX */

const weddingPhotos = document.querySelectorAll(".wedding-gallery-grid img");
const weddingLightbox = document.getElementById("weddingLightbox");

if (weddingPhotos.length && weddingLightbox) {
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");
    const lightboxCounter = document.getElementById("lightboxCounter");

    let currentWeddingPhoto = 0;

    function showWeddingPhoto(index) {
        currentWeddingPhoto = (index + weddingPhotos.length) % weddingPhotos.length;
        lightboxImage.src = weddingPhotos[currentWeddingPhoto].src;
        lightboxImage.alt = weddingPhotos[currentWeddingPhoto].alt;
        lightboxCounter.textContent =
            `${currentWeddingPhoto + 1} / ${weddingPhotos.length}`;
    }

    function closeWeddingLightbox() {
        weddingLightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    weddingPhotos.forEach((photo, index) => {
        photo.style.cursor = "pointer";
        photo.addEventListener("click", () => {
            showWeddingPhoto(index);
            weddingLightbox.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    });

    lightboxClose.addEventListener("click", closeWeddingLightbox);
    lightboxPrev.addEventListener("click", () => showWeddingPhoto(currentWeddingPhoto - 1));
    lightboxNext.addEventListener("click", () => showWeddingPhoto(currentWeddingPhoto + 1));

    weddingLightbox.addEventListener("click", (event) => {
        if (event.target === weddingLightbox) closeWeddingLightbox();
    });

    document.addEventListener("keydown", (event) => {
        if (!weddingLightbox.classList.contains("active")) return;
        if (event.key === "Escape") closeWeddingLightbox();
        if (event.key === "ArrowLeft") showWeddingPhoto(currentWeddingPhoto - 1);
        if (event.key === "ArrowRight") showWeddingPhoto(currentWeddingPhoto + 1);
    });
}


/* KAVOD GRADUATION GALLERY LIGHTBOX */

const graduationPhotos = document.querySelectorAll(".graduation-gallery-grid img");
const graduationLightbox = document.getElementById("graduationLightbox");

if (graduationPhotos.length && graduationLightbox) {
    const graduationImage = document.getElementById("graduationLightboxImage");
    const graduationClose = document.getElementById("graduationLightboxClose");
    const graduationPrev = document.getElementById("graduationLightboxPrev");
    const graduationNext = document.getElementById("graduationLightboxNext");
    const graduationCounter = document.getElementById("graduationLightboxCounter");

    let currentGraduationPhoto = 0;

    function showGraduationPhoto(index) {
        currentGraduationPhoto =
            (index + graduationPhotos.length) % graduationPhotos.length;

        graduationImage.src = graduationPhotos[currentGraduationPhoto].src;
        graduationImage.alt = graduationPhotos[currentGraduationPhoto].alt;
        graduationCounter.textContent =
            `${currentGraduationPhoto + 1} / ${graduationPhotos.length}`;
    }

    function closeGraduationLightbox() {
        graduationLightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    graduationPhotos.forEach((photo, index) => {
        photo.style.cursor = "pointer";

        photo.addEventListener("click", () => {
            showGraduationPhoto(index);
            graduationLightbox.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    });

    graduationClose.addEventListener("click", closeGraduationLightbox);
    graduationPrev.addEventListener("click", () =>
        showGraduationPhoto(currentGraduationPhoto - 1)
    );
    graduationNext.addEventListener("click", () =>
        showGraduationPhoto(currentGraduationPhoto + 1)
    );

    graduationLightbox.addEventListener("click", (event) => {
        if (event.target === graduationLightbox) {
            closeGraduationLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!graduationLightbox.classList.contains("active")) return;
        if (event.key === "Escape") closeGraduationLightbox();
        if (event.key === "ArrowLeft") {
            showGraduationPhoto(currentGraduationPhoto - 1);
        }
        if (event.key === "ArrowRight") {
            showGraduationPhoto(currentGraduationPhoto + 1);
        }
    });
}


/* KAVOD FAMILY EVENTS GALLERY LIGHTBOX */

const familyPhotos = document.querySelectorAll(".family-gallery-grid img");
const familyLightbox = document.getElementById("familyLightbox");

if (familyPhotos.length && familyLightbox) {

    const familyImage = document.getElementById("familyLightboxImage");
    const familyClose = document.getElementById("familyLightboxClose");
    const familyPrev = document.getElementById("familyLightboxPrev");
    const familyNext = document.getElementById("familyLightboxNext");
    const familyCounter = document.getElementById("familyLightboxCounter");

    let currentFamilyPhoto = 0;

    function showFamilyPhoto(index) {
        currentFamilyPhoto =
            (index + familyPhotos.length) % familyPhotos.length;

        familyImage.src = familyPhotos[currentFamilyPhoto].src;
        familyImage.alt = familyPhotos[currentFamilyPhoto].alt;

        familyCounter.textContent =
            `${currentFamilyPhoto + 1} / ${familyPhotos.length}`;
    }

    function closeFamilyLightbox() {
        familyLightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    familyPhotos.forEach((photo, index) => {

        photo.style.cursor = "pointer";

        photo.addEventListener("click", () => {
            showFamilyPhoto(index);
            familyLightbox.classList.add("active");
            document.body.style.overflow = "hidden";
        });

    });

    familyClose.addEventListener("click", closeFamilyLightbox);

    familyPrev.addEventListener("click", () => {
        showFamilyPhoto(currentFamilyPhoto - 1);
    });

    familyNext.addEventListener("click", () => {
        showFamilyPhoto(currentFamilyPhoto + 1);
    });

    familyLightbox.addEventListener("click", (event) => {
        if (event.target === familyLightbox) {
            closeFamilyLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {

        if (!familyLightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeFamilyLightbox();
        }

        if (event.key === "ArrowLeft") {
            showFamilyPhoto(currentFamilyPhoto - 1);
        }

        if (event.key === "ArrowRight") {
            showFamilyPhoto(currentFamilyPhoto + 1);
        }

    });
}


/* KAVOD CORPORATE GALLERY LIGHTBOX */

const corporatePhotos = document.querySelectorAll(".corporate-gallery-grid img");
const corporateLightbox = document.getElementById("corporateLightbox");

if (corporatePhotos.length && corporateLightbox) {

    const corporateImage = document.getElementById("corporateLightboxImage");
    const corporateClose = document.getElementById("corporateLightboxClose");
    const corporatePrev = document.getElementById("corporateLightboxPrev");
    const corporateNext = document.getElementById("corporateLightboxNext");
    const corporateCounter = document.getElementById("corporateLightboxCounter");

    let currentCorporatePhoto = 0;

    function showCorporatePhoto(index) {
        currentCorporatePhoto =
            (index + corporatePhotos.length) % corporatePhotos.length;

        corporateImage.src = corporatePhotos[currentCorporatePhoto].src;
        corporateImage.alt = corporatePhotos[currentCorporatePhoto].alt;

        corporateCounter.textContent =
            `${currentCorporatePhoto + 1} / ${corporatePhotos.length}`;
    }

    function closeCorporateLightbox() {
        corporateLightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    corporatePhotos.forEach((photo, index) => {

        photo.style.cursor = "pointer";

        photo.addEventListener("click", () => {
            showCorporatePhoto(index);
            corporateLightbox.classList.add("active");
            document.body.style.overflow = "hidden";
        });

    });

    corporateClose.addEventListener("click", closeCorporateLightbox);

    corporatePrev.addEventListener("click", () => {
        showCorporatePhoto(currentCorporatePhoto - 1);
    });

    corporateNext.addEventListener("click", () => {
        showCorporatePhoto(currentCorporatePhoto + 1);
    });

    corporateLightbox.addEventListener("click", (event) => {
        if (event.target === corporateLightbox) {
            closeCorporateLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {

        if (!corporateLightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeCorporateLightbox();
        }

        if (event.key === "ArrowLeft") {
            showCorporatePhoto(currentCorporatePhoto - 1);
        }

        if (event.key === "ArrowRight") {
            showCorporatePhoto(currentCorporatePhoto + 1);
        }

    });
}


/* KAVOD PORTRAITS GALLERY LIGHTBOX */
const portraitPhotos = document.querySelectorAll(".portrait-gallery-grid img");
const portraitLightbox = document.getElementById("portraitLightbox");

if (portraitPhotos.length && portraitLightbox) {
    const portraitImage = document.getElementById("portraitLightboxImage");
    const portraitClose = document.getElementById("portraitLightboxClose");
    const portraitPrev = document.getElementById("portraitLightboxPrev");
    const portraitNext = document.getElementById("portraitLightboxNext");
    const portraitCounter = document.getElementById("portraitLightboxCounter");

    let currentPortraitPhoto = 0;

    function showPortraitPhoto(index) {
        currentPortraitPhoto =
            (index + portraitPhotos.length) % portraitPhotos.length;

        portraitImage.src = portraitPhotos[currentPortraitPhoto].src;
        portraitImage.alt = portraitPhotos[currentPortraitPhoto].alt;

        portraitCounter.textContent =
            `${currentPortraitPhoto + 1} / ${portraitPhotos.length}`;
    }

    function closePortraitLightbox() {
        portraitLightbox.classList.remove("active");
        document.body.style.overflow = "";
    }

    portraitPhotos.forEach((photo, index) => {
        photo.style.cursor = "pointer";

        photo.addEventListener("click", () => {
            showPortraitPhoto(index);
            portraitLightbox.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    });

    portraitClose.addEventListener("click", closePortraitLightbox);

    portraitPrev.addEventListener("click", () => {
        showPortraitPhoto(currentPortraitPhoto - 1);
    });

    portraitNext.addEventListener("click", () => {
        showPortraitPhoto(currentPortraitPhoto + 1);
    });

    portraitLightbox.addEventListener("click", (event) => {
        if (event.target === portraitLightbox) {
            closePortraitLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!portraitLightbox.classList.contains("active")) return;

        if (event.key === "Escape") closePortraitLightbox();

        if (event.key === "ArrowLeft") {
            showPortraitPhoto(currentPortraitPhoto - 1);
        }

        if (event.key === "ArrowRight") {
            showPortraitPhoto(currentPortraitPhoto + 1);
        }
    });
}
