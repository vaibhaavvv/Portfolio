// ─── HAMBURGER MENU ──────────────────────────────────────────────────────────
const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
const menu_item = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
const header = document.querySelector('.header.container');

hamburger.addEventListener('click', () => {
	hamburger.classList.toggle('active');
	mobile_menu.classList.toggle('active');
});

// ─── SCROLL: NAVBAR BACKGROUND ───────────────────────────────────────────────
document.addEventListener('scroll', () => {
	var scroll_position = window.scrollY;
	if (scroll_position > 250) {
		header.style.backgroundColor = '#29323c';
	} else {
		header.style.backgroundColor = 'transparent';
	}
});

// ─── CLOSE MENU ON LINK CLICK ────────────────────────────────────────────────
menu_item.forEach((item) => {
	item.addEventListener('click', () => {
		hamburger.classList.toggle('active');
		mobile_menu.classList.toggle('active');
	});
});

// ─── SCROLL REVEAL ───────────────────────────────────────────────────────────
// Adds a subtle fade-in-up effect to skill cards, project items, timeline items
// and contact cards as they enter the viewport.
const revealElements = document.querySelectorAll(
	'.skill-item, .project-item, .timeline-item, .contact-item, .cert-item'
);

const revealObserver = new IntersectionObserver((entries) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			entry.target.style.opacity = '1';
			entry.target.style.transform = 'translateY(0)';
			revealObserver.unobserve(entry.target);
		}
	});
}, {
	threshold: 0.12,
	rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach((el) => {
	el.style.opacity = '0';
	el.style.transform = 'translateY(24px)';
	el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
	revealObserver.observe(el);
});