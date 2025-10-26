const form = document.getElementById('regForm');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  feedback.textContent = 'Thank you! Your registration is confirmed.';
  feedback.style.color = 'green';
  form.reset();
});

