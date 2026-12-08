const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close");
const modalImage = document.getElementById("modalImage");
const miniatures = Array.from(document.querySelectorAll(".miniature-img, .how-to-img"));

let currentIndex = 0;
let previewTrigger = null;

function openImage(index, trigger) {
    previewTrigger = trigger;
    showImage(index);
    modal.style.display = "flex";
    if (previewTrigger) closeBtn.focus();
}

function showImage(index) {
    // Wrap around at either end
    if (index >= miniatures.length) {
        index = 0;
    }

    if (index < 0) {
        index = miniatures.length - 1;
    }

    currentIndex = index;
    modalImage.src = miniatures[currentIndex].src;
    modalImage.alt = miniatures[currentIndex].alt;
}

function closeModal() {
    modal.style.display = "none";
    if (previewTrigger) previewTrigger.focus();
}

closeBtn.addEventListener("click", closeModal);

// Close when clicking outside the image
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Open miniature
miniatures.forEach((element, index) => {
    const preview = element.closest(".photo-preview");
    (preview || element).addEventListener("click", () => {
        openImage(index, preview);
    });
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
    // Don't do anything if modal isn't open
    if (modal.style.display !== "flex") {
        return;
    }

    switch (e.key) {
        case "Tab":
            if (previewTrigger) e.preventDefault();
            break;

        case "Escape":
            closeModal();
            break;

        case "ArrowRight":
            e.preventDefault();
            showImage(currentIndex + 1);
            break;

        case "ArrowLeft":
            e.preventDefault();
            showImage(currentIndex - 1);
            break;
    }
});
