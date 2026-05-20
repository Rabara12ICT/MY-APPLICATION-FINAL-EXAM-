const bookingForm = document.getElementById('bookingForm');
const summaryName = document.getElementById('summaryName');
const summaryEmail = document.getElementById('summaryEmail');
const summarySession = document.getElementById('summarySession');
const summaryDate = document.getElementById('summaryDate');
const summaryPackage = document.getElementById('summaryPackage');
const summaryCost = document.getElementById('summaryCost');
const summaryCard = document.getElementById('summaryCard');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

const packagePricing = {
  Starter: 150,
  Classic: 280,
  Premium: 420,
};

function formatDateForSummary(value) {
  if (!value) return '-';
  const date = new Date(value);
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

function updateSummary() {
  const name = bookingForm.clientName.value.trim();
  const email = bookingForm.clientEmail.value.trim();
  const sessionType = bookingForm.sessionType.value;
  const bookingDate = bookingForm.bookingDate.value;
  const sessionPackage = bookingForm.sessionPackage.value;
  const cost = packagePricing[sessionPackage] || 0;

  summaryName.textContent = name || '-';
  summaryEmail.textContent = email || '-';
  summarySession.textContent = sessionType;
  summaryDate.textContent = formatDateForSummary(bookingDate);
  summaryPackage.textContent = `${sessionPackage} Package`;
  summaryCost.textContent = cost ? `$${cost}.00` : '-';
}

function showBookingConfirmation() {
  const confirmationBanner = document.createElement('div');
  confirmationBanner.className = 'confirmation-banner';
  confirmationBanner.innerHTML = `
    <strong>Booking confirmed!</strong>
    Your session request has been sent. We will follow up by email with final availability and a photographer plan.
  `;
  document.body.prepend(confirmationBanner);
  setTimeout(() => {
    confirmationBanner.classList.add('visible');
  }, 20);
  setTimeout(() => {
    confirmationBanner.classList.remove('visible');
    setTimeout(() => confirmationBanner.remove(), 400);
  }, 6000);
}

bookingForm.addEventListener('input', updateSummary);

bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  const requiredFields = ['clientName', 'clientEmail', 'bookingDate'];
  const isValid = requiredFields.every(id => bookingForm[id].value.trim());

  if (!isValid) {
    alert('Please complete all required fields before booking.');
    return;
  }

  updateSummary();
  showBookingConfirmation();
  bookingForm.reset();
  setTimeout(updateSummary, 50);
});

menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 720) {
    mainNav.classList.remove('open');
  }
});

updateSummary();
