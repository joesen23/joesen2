AOS.init({
    duration: 1000,
    once: true
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('active');

    if (navLinks.classList.contains('active')) {
        hamburger.textContent = '✕';
    } else {
        hamburger.textContent = '☰';
    }
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('active');
        hamburger.textContent = '☰';
    });
});
