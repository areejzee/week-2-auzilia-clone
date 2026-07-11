// mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle) {
  navToggle.addEventListener('click', function() {
    mainNav.classList.toggle('open');
    const isOpen = mainNav.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(function(item) {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', function() {
    item.classList.toggle('open');
  });
});

// smooth scrolling for same-page anchor links
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(function(link) {
  link.addEventListener('click', function(e) {
    const targetId = link.getAttribute('href').slice(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// scroll fade-in animation
const fadeEls = document.querySelectorAll('main section');

fadeEls.forEach(function(el) {
  el.classList.add('fade-in');
});

function checkFadeIn() {
  fadeEls.forEach(function(el) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkFadeIn);
checkFadeIn();

// enquiry form validation
const enquiryForm = document.getElementById('enquiryForm');

if (enquiryForm) {
  enquiryForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('enqName');
    const email = document.getElementById('enqEmail');
    const message = document.getElementById('enqMessage');
    let valid = true;

    if (name.value.trim() === '') {
      document.getElementById('enqNameError').textContent = 'Name is required.';
      valid = false;
    } else {
      document.getElementById('enqNameError').textContent = '';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      document.getElementById('enqEmailError').textContent = 'Enter a valid email.';
      valid = false;
    } else {
      document.getElementById('enqEmailError').textContent = '';
    }

    if (message.value.trim() === '') {
      document.getElementById('enqMessageError').textContent = 'Message is required.';
      valid = false;
    } else {
      document.getElementById('enqMessageError').textContent = '';
    }

    if (valid) {
      document.getElementById('enqSuccess').classList.add('show');
      enquiryForm.reset();
    }
  });
}

// booking form validation
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('bkName');
    const email = document.getElementById('bkEmail');
    const phone = document.getElementById('bkPhone');
    const date = document.getElementById('bkDate');
    const time = document.getElementById('bkTime');
    const guests = document.getElementById('bkGuests');
    let valid = true;

    if (name.value.trim() === '') {
      document.getElementById('bkNameError').textContent = 'Name is required.';
      valid = false;
    } else {
      document.getElementById('bkNameError').textContent = '';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      document.getElementById('bkEmailError').textContent = 'Enter a valid email.';
      valid = false;
    } else {
      document.getElementById('bkEmailError').textContent = '';
    }

    if (phone.value.trim() === '') {
      document.getElementById('bkPhoneError').textContent = 'Phone number is required.';
      valid = false;
    } else {
      document.getElementById('bkPhoneError').textContent = '';
    }

    if (date.value === '') {
      document.getElementById('bkDateError').textContent = 'Please pick a date.';
      valid = false;
    } else {
      document.getElementById('bkDateError').textContent = '';
    }

    if (time.value === '') {
      document.getElementById('bkTimeError').textContent = 'Please pick a time.';
      valid = false;
    } else {
      document.getElementById('bkTimeError').textContent = '';
    }

    if (guests.value === '' || guests.value < 1) {
      document.getElementById('bkGuestsError').textContent = 'Enter number of guests.';
      valid = false;
    } else {
      document.getElementById('bkGuestsError').textContent = '';
    }

    if (valid) {
      document.getElementById('bkSuccess').classList.add('show');
      bookingForm.reset();
    }
  });
}