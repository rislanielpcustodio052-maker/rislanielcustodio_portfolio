// Responsive Navbar Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
	navLinks.classList.toggle('active');
	menuToggle.classList.toggle('open');
});

// Animate on scroll
function revealOnScroll() {
	const reveals = document.querySelectorAll('.fade-in, .slide-up');
	const windowHeight = window.innerHeight;
	reveals.forEach(el => {
		const top = el.getBoundingClientRect().top;
		if (top < windowHeight - 60) {
			el.style.animationPlayState = 'running';
		}
	});
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Contact form feedback
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
if (contactForm) {
	contactForm.addEventListener('submit', function(e) {
		e.preventDefault();
		formMessage.textContent = 'Thank you for reaching out! 🚀';
		formMessage.style.opacity = 1;
		setTimeout(() => {
			formMessage.style.opacity = 0;
			contactForm.reset();
		}, 2500);
	});
}

// Modal popup for Portfolio Website
const portfolioCard = document.getElementById('portfolio-website-card');
const modal = document.getElementById('portfolio-modal');
const modalImg = document.getElementById('modal-img');
const modalClose = document.getElementById('modal-close');
if (portfolioCard && modal && modalImg && modalClose) {
	portfolioCard.addEventListener('click', () => {
		modal.classList.add('active');
		document.body.style.overflow = 'hidden';
	});
	modalClose.addEventListener('click', () => {
		modal.classList.remove('active');
		document.body.style.overflow = '';
	});
	modal.addEventListener('click', (e) => {
		if (e.target === modal) {
			modal.classList.remove('active');
			document.body.style.overflow = '';
		}
	});
}