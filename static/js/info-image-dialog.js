const guideDialog = document.querySelector('.info-image-dialog');
const guideImageLinks = Array.from(document.querySelectorAll('.info-guide-image'));
const guideImage = guideDialog.querySelector('img');
let guideImageIndex = 0;

function showGuideImage(index) {
    guideImageIndex = (index + guideImageLinks.length) % guideImageLinks.length;
    const link = guideImageLinks[guideImageIndex];
    guideImage.src = link.href;
    guideImage.alt = link.querySelector('img').alt;
}

guideImageLinks.forEach((link, index) => {
    link.addEventListener('click', (event) => {
        if (typeof guideDialog.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }
        event.preventDefault();
        showGuideImage(index);
        guideDialog.showModal();
    });
});

guideDialog.addEventListener('keydown', (event) => {
    if (guideImageLinks.length < 2) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showGuideImage(guideImageIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
});
