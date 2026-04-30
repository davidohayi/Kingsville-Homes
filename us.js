document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header');
  if (!header) {
    console.error('Header element not found!');
    return;
  }

  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      // Scrolling down past 100px — hide navbar
      header.classList.add('nav-hidden');
    } else if (currentScrollY < lastScrollY) {
      // Scrolling up — show navbar
      header.classList.remove('nav-hidden');
    }

    lastScrollY = currentScrollY;
  });
});