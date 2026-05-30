const galleryImages = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;

// Open Lightbox

galleryImages.forEach((img, index) => {

    img.addEventListener("click", () => {

        currentIndex = index;

        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    });

});

// Close Lightbox

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

// Next Image

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= galleryImages.length) {
        currentIndex = 0;
    }

    lightboxImg.src = galleryImages[currentIndex].src;
});

// Previous Image

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = galleryImages.length - 1;
    }

    lightboxImg.src = galleryImages[currentIndex].src;
});

// Close when clicking outside image

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});

// Filter Function

function filterImages(category) {

    const images = document.querySelectorAll(".image");

    images.forEach(image => {

        if (category === "all") {
            image.style.display = "block";
        } else if (image.classList.contains(category)) {
            image.style.display = "block";
        } else {
            image.style.display = "none";
        }

    });
}