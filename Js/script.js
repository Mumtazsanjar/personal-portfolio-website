document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));
    const navHeight = document.querySelector('.navbar').offsetHeight;

    const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;

    window.scrollTo({
      top: elementPosition - navHeight,
      behavior: 'smooth'
    });
  });
});
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menuToggle.classList.toggle('active'); 
});