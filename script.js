/* ════════════════════════════════
   1. DARK MODE TOGGLE + LOCALSTORAGE
════════════════════════════════ */
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const themeLabel  = document.getElementById('themeLabel');

function setTheme(dark) {
  if (dark) {
    html.setAttribute('data-theme', 'dark');
    themeIcon.textContent  = '☀️';
    themeLabel.textContent = 'Light';
  } else {
    html.setAttribute('data-theme', 'light');
    themeIcon.textContent  = '🌙';
    themeLabel.textContent = 'Dark';
  }
  localStorage.setItem('dark', dark);
}

const savedDark = localStorage.getItem('dark') === 'true';
setTheme(savedDark);

themeToggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  setTheme(!isDark);
});


/* ════════════════════════════════
   2. DYNAMIC NAVBAR ON SCROLL
════════════════════════════════ */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});


/* ════════════════════════════════
   3. MOBILE MENU (icon button)
════════════════════════════════ */
const menuBtn      = document.getElementById('icon');   // ✅ no conflict
const navLinksMenu = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinksMenu.classList.toggle('open');

  const menuIcon = menuBtn.querySelector('i');
  if (navLinksMenu.classList.contains('open')) {
    menuIcon.classList.replace('fa-bars', 'fa-xmark');
  } else {
    menuIcon.classList.replace('fa-xmark', 'fa-bars');
  }
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinksMenu.classList.remove('open');
    menuBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
  });
});


/* ════════════════════════════════
   4. SKILL BAR ANIMATIONS
════════════════════════════════ */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill  = entry.target;
      const width = parseFloat(fill.dataset.width);
      fill.style.transform = `scaleX(${width})`;
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));


/* ════════════════════════════════
   5. CONTACT FORM VALIDATION
════════════════════════════════ */
const form = document.getElementById('contactForm');

function showError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.add('error');
  field.classList.remove('success');
  error.classList.add('show');
  return false;
}

function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.remove('error');
  field.classList.add('success');
  error.classList.remove('show');
  return true;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateField(id) {
  const val = document.getElementById(id).value.trim();
  switch (id) {
    case 'fname':   return val ? clearError('fname','fnameError')       : showError('fname','fnameError');
    case 'lname':   return val ? clearError('lname','lnameError')       : showError('lname','lnameError');
    case 'email':   return isValidEmail(val) ? clearError('email','emailError') : showError('email','emailError');
    case 'subject': return val ? clearError('subject','subjectError')   : showError('subject','subjectError');
    case 'message': return val.length >= 10 ? clearError('message','messageError') : showError('message','messageError');
  }
}

['fname', 'lname', 'email', 'subject', 'message'].forEach(id => {
  const field = document.getElementById(id);
  field.addEventListener('blur', () => validateField(id));
  field.addEventListener('input', () => {
    if (field.classList.contains('error')) validateField(id);
  });
});

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const allValid = [
    validateField('fname'),
    validateField('lname'),
    validateField('email'),
    validateField('subject'),
    validateField('message'),
  ].every(Boolean);

  if (allValid) {
    const banner = document.getElementById('successBanner');
    banner.classList.add('show');
    form.reset();
    ['fname','lname','email','subject','message'].forEach(id => {
      document.getElementById(id).classList.remove('success');
    });
    setTimeout(() => banner.classList.remove('show'), 5000);
  }
});