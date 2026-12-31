const openModalBtn = document.getElementById('openModalBtn');
const modalContainer = document.getElementById('modalContainer');
let isModalLoaded = false;

openModalBtn.addEventListener('click', async () => {
  // Fetch the HTML file only the first time the button is clicked
  if (!isModalLoaded) {
    const response = await fetch('contct-us.html');
    modalContainer.innerHTML = await response.text();
    initModalEvents();
    isModalLoaded = true;
  } else {
    const contactModal = document.getElementById('contactModal');
    contactModal.classList.add('active');
    contactModal.setAttribute('aria-hidden', 'false');
  }
});

function initModalEvents() {
  const closeModalBtn = document.getElementById('closeModalBtn');
  const contactModal = document.getElementById('contactModal');
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const statusMessage = document.getElementById('statusMessage');
  const copyBtn = document.getElementById('copyBtn');
  const companyEmail = document.getElementById('companyEmail').textContent;

  function closeModal() {
    contactModal.classList.remove('active');
    contactModal.setAttribute('aria-hidden', 'true');
  }

  closeModalBtn.addEventListener('click', closeModal);
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal.classList.contains('active')) closeModal();
  });

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(companyEmail).then(() => {
      copyBtn.textContent = 'Copied!';
      setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
    });
  });

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    statusMessage.className = 'status-message';
    statusMessage.textContent = '';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    let isValid = true;
    document.getElementById('nameError').style.display = name ? 'none' : 'block';
    if (!name) isValid = false;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const validEmail = email && emailPattern.test(email);
    document.getElementById('emailError').style.display = validEmail ? 'none' : 'block';
    if (!validEmail) isValid = false;

    document.getElementById('subjectError').style.display = subject ? 'none' : 'block';
    if (!subject) isValid = false;

    document.getElementById('messageError').style.display = message ? 'none' : 'block';
    if (!message) isValid = false;

    if (!isValid) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
      statusMessage.textContent = `Thanks, ${name}! Your message has been sent.`;
      statusMessage.classList.add('success');
      contactForm.reset();
    }, 1000);
  });
}
