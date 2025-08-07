const form = document.getElementById('guideForm');
const successMessage = document.getElementById('successMessage');

form.addEventListener('submit', function(event) {
  event.preventDefault();
  const email = document.getElementById('email').value;

  // Aqui você poderia integrar com uma API real no futuro
  if (email) {
    successMessage.style.display = 'block';
    form.reset();
  }
});
