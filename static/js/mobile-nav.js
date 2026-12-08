
const mobileMenuButton = document.querySelector('.mobile-nav-btn');
const mobileMenuLinks = document.getElementById('NavLinks');

function setMobileMenu(open) {
    mobileMenuButton.setAttribute('aria-expanded', String(open));
    mobileMenuLinks.classList.toggle('is-open', open);
}

mobileMenuButton.addEventListener('click', () => {
    setMobileMenu(mobileMenuButton.getAttribute('aria-expanded') === 'false');
});

document.addEventListener('click', (event) => {
    if (!mobileMenuButton.contains(event.target) && !mobileMenuLinks.contains(event.target)) {
        setMobileMenu(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenuButton.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        mobileMenuButton.focus();
    }
});
