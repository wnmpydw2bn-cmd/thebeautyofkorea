const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelector('.subscribe-form')?.addEventListener('submit', (event) => {
  event.preventEvent?.();
  event.preventDefault();
  const input = event.currentTarget.querySelector('input');
  if (!input.value) return;
  input.value = '';
  input.placeholder = 'Thank you for subscribing!';
});
