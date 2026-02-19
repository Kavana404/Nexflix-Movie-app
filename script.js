// Header on scroll
(function () {
  const header = document.querySelector('.header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Language / translator
(function () {
  var LANG_STORAGE_KEY = 'stream_demo_lang';
  var langLabels = {
    en: 'English',
    hi: 'हिन्दी',
    kn: 'ಕನ್ನಡ',
    ta: 'தமிழ்',
    te: 'తెలుగు',
    bn: 'বাংলা',
    es: 'Español',
    fr: 'Français'
  };
  var translations = {
    en: {
      navHome: 'Home',
      navTV: 'TV Shows',
      navMovies: 'Movies',
      navPopular: 'New & Popular',
      navList: 'My List',
      landingHeadline: 'Unlimited movies, series & more.',
      tagline: 'Your next favourite show is waiting.',
      landingSubtext: 'Watch anywhere. Cancel anytime. One plan, all of STREAM.',
      feature1: 'Ad-free experience',
      feature2: 'Watch on any device',
      feature3: 'New titles added weekly',
      getStarted: 'Get Started',
      emailPlaceholder: 'Email address'
    },
    hi: {
      navHome: 'होम',
      navTV: 'टीवी शो',
      navMovies: 'फ़िल्में',
      navPopular: 'नया और लोकप्रिय',
      navList: 'मेरी सूची',
      landingHeadline: 'असीमित फ़िल्में, सीरीज़ और बहुत कुछ।',
      tagline: 'आपका अगला पसंदीदा शो इंतज़ार कर रहा है।',
      landingSubtext: 'कहीं भी देखें। कभी भी रद्द करें। एक प्लान, पूरा STREAM।',
      feature1: 'विज्ञापन-मुक्त अनुभव',
      feature2: 'किसी भी डिवाइस पर देखें',
      feature3: 'हर हफ्ते नई कृतियाँ',
      getStarted: 'शुरू करें',
      emailPlaceholder: 'ईमेल पता'
    },
    kn: {
      navHome: 'ಮುಖಪುಟ',
      navTV: 'ಟಿವಿ ಶೋಗಳು',
      navMovies: 'ಚಲನಚಿತ್ರಗಳು',
      navPopular: 'ಹೊಸ ಮತ್ತು ಜನಪ್ರಿಯ',
      navList: 'ನನ್ನ ಪಟ್ಟಿ',
      landingHeadline: 'ಅನಿಯಮಿತ ಚಲನಚಿತ್ರಗಳು, ಸರಣಿಗಳು ಮತ್ತು ಇನ್ನಷ್ಟು.',
      tagline: 'ನಿಮ್ಮ ಮುಂದಿನ ಅಚ್ಚುಮೆಚ್ಚಿನ ಶೋ ಕಾಯುತ್ತಿದೆ.',
      landingSubtext: 'ಎಲ್ಲಿಯಾದರೂ ನೋಡಿ. ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ರದ್ದುಗೊಳಿಸಿ. ಒಂದು ಯೋಜನೆ, ಎಲ್ಲಾ STREAM.',
      feature1: 'ಜಾಹೀರಾತು-ರಹಿತ ಅನುಭವ',
      feature2: 'ಯಾವುದೇ ಸಾಧನದಲ್ಲಿ ನೋಡಿ',
      feature3: 'ಪ್ರತಿ ವಾರ ಹೊಸ ಶೀರ್ಷಿಕೆಗಳು',
      getStarted: 'ಪ್ರಾರಂಭಿಸಿ',
      emailPlaceholder: 'ಇಮೇಲ್ ವಿಳಾಸ'
    },
    ta: {
      navHome: 'முகப்பு',
      navTV: 'டிவி நிகழ்ச்சிகள்',
      navMovies: 'திரைப்படங்கள்',
      navPopular: 'புதிய மற்றும் பிரபலமானவை',
      navList: 'எனது பட்டியல்',
      landingHeadline: 'வரம்பற்ற திரைப்படங்கள், தொடர்கள் மற்றும் பல.',
      tagline: 'உங்கள் அடுத்த விருப்ப நிகழ்ச்சி காத்திருக்கிறது.',
      landingSubtext: 'எங்கேயும் பாருங்கள். எப்போது வேண்டுமானாலும் ரத்து செய்யுங்கள். ஒரு திட்டம், அனைத்து STREAM.',
      feature1: 'விளம்பரமில்லா அனுபவம்',
      feature2: 'எந்த சாதனத்திலும் பாருங்கள்',
      feature3: 'வாரந்தோறும் புதிய தலைப்புகள்',
      getStarted: 'தொடங்குங்கள்',
      emailPlaceholder: 'மின்னஞ்சல் முகவரி'
    },
    te: {
      navHome: 'హోమ్',
      navTV: 'టీవీ షోలు',
      navMovies: 'సినిమాలు',
      navPopular: 'కొత్త మరియు ప్రసిద్ధం',
      navList: 'నా జాబితా',
      landingHeadline: 'అపరిమిత సినిమాలు, సిరీస్ మరియు మరిన్ని.',
      tagline: 'మీ తదుపరి ఇష్టమైన షో వేచి ఉంది.',
      landingSubtext: 'ఎక్కడైనా చూడండి. ఎప్పుడైనా రద్దు చేయండి. ఒక ప్లాన్, అన్ని STREAM.',
      feature1: 'ప్రకటనలు లేని అనుభవం',
      feature2: 'ఏ పరికరంలోనైనా చూడండి',
      feature3: 'వారానికి కొత్త శీర్షికలు',
      getStarted: 'ప్రారంభించండి',
      emailPlaceholder: 'ఇమెయిల్ చిరునామా'
    },
    bn: {
      navHome: 'হোম',
      navTV: 'টিভি শো',
      navMovies: 'সিনেমা',
      navPopular: 'নতুন এবং জনপ্রিয়',
      navList: 'আমার তালিকা',
      landingHeadline: 'অসীম সিনেমা, সিরিজ এবং আরও অনেক কিছু।',
      tagline: 'আপনার পরবর্তী প্রিয় শো অপেক্ষা করছে।',
      landingSubtext: 'যেখানেই দেখুন। যেকোনো সময় বাতিল করুন। একটি প্ল্যান, সব STREAM।',
      feature1: 'বিজ্ঞাপন-মুক্ত অভিজ্ঞতা',
      feature2: 'যেকোনো ডিভাইসে দেখুন',
      feature3: 'সাপ্তাহিক নতুন টাইটেল',
      getStarted: 'শুরু করুন',
      emailPlaceholder: 'ইমেইল ঠিকানা'
    },
    es: {
      navHome: 'Inicio',
      navTV: 'Series',
      navMovies: 'Películas',
      navPopular: 'Nuevo y popular',
      navList: 'Mi lista',
      landingHeadline: 'Películas, series y más sin límite.',
      tagline: 'Tu próxima serie favorita te está esperando.',
      landingSubtext: 'Mira donde quieras. Cancela cuando quieras. Un plan, todo STREAM.',
      feature1: 'Sin anuncios',
      feature2: 'En cualquier dispositivo',
      feature3: 'Nuevos títulos cada semana',
      getStarted: 'Comenzar',
      emailPlaceholder: 'Correo electrónico'
    },
    fr: {
      navHome: 'Accueil',
      navTV: 'Séries',
      navMovies: 'Films',
      navPopular: 'Nouveautés et tendances',
      navList: 'Ma liste',
      landingHeadline: 'Films, séries et plus sans limite.',
      tagline: 'Votre prochaine série préférée vous attend.',
      landingSubtext: 'Regardez partout. Annulez quand vous voulez. Un abonnement, tout STREAM.',
      feature1: 'Sans publicité',
      feature2: 'Sur tous vos appareils',
      feature3: 'Nouveautés chaque semaine',
      getStarted: 'Commencer',
      emailPlaceholder: 'Adresse e-mail'
    }
  };

  function getStoredLang() {
    try {
      var lang = localStorage.getItem(LANG_STORAGE_KEY);
      return (lang && translations[lang]) ? lang : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function setStoredLang(lang) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {}
  }

  function applyLanguage(lang) {
    var t = translations[lang];
    if (!t) return;
    if (document.documentElement) document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var text = t[key];
      if (text === undefined) return;
      if (key === 'getStarted') {
        el.innerHTML = text + ' <span class="arrow">&#8250;</span>';
      } else {
        el.textContent = text;
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var text = t[key];
      if (text !== undefined) el.placeholder = text;
    });
    var label = document.getElementById('langLabel');
    if (label && langLabels[lang]) label.textContent = langLabels[lang];
  }

  var langSelect = document.querySelector('.lang-select');
  var langBtn = document.getElementById('langBtn');
  var langDropdown = document.getElementById('langDropdown');
  var langOptions = document.querySelectorAll('.lang-option');

  if (langBtn && langDropdown) {
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = langSelect.classList.toggle('open');
      langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      langDropdown.setAttribute('aria-hidden', open ? 'false' : 'true');
    });

    langDropdown.addEventListener('click', function (e) {
      e.stopPropagation();
    });

    langOptions.forEach(function (opt) {
      opt.addEventListener('click', function () {
        var lang = opt.getAttribute('data-lang');
        if (!lang || !translations[lang]) return;
        setStoredLang(lang);
        applyLanguage(lang);
        langSelect.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
        langDropdown.setAttribute('aria-hidden', 'true');
      });
    });

    document.addEventListener('click', function () {
      if (langSelect.classList.contains('open')) {
        langSelect.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
        langDropdown.setAttribute('aria-hidden', 'true');
      }
    });
  }

  var currentLang = getStoredLang();
  applyLanguage(currentLang);
})();

// Nav filter: show related content for Home, TV Shows, Movies, New & Popular, My List
(function () {
  var NAV_CATEGORIES = {
    home: ['trending', 'popular', 'movies', 'tv', 'dramas', 'mylist', 'action', 'comedies'],
    tv: ['tv', 'dramas'],
    movies: ['movies', 'action', 'comedies'],
    popular: ['trending', 'popular'],
    mylist: ['mylist']
  };

  var navLinks = document.querySelectorAll('.nav-link[data-nav]');
  var contentRows = document.querySelectorAll('.content-row');
  var contentSection = document.getElementById('contentSection');

  function setActiveNav(activeValue) {
    navLinks.forEach(function (link) {
      if (link.getAttribute('data-nav') === activeValue) link.classList.add('active');
      else link.classList.remove('active');
    });
  }

  function showCategory(navValue) {
    var categories = NAV_CATEGORIES[navValue];
    if (!categories) return;
    setActiveNav(navValue);
    contentRows.forEach(function (row, index) {
      var cat = row.getAttribute('data-category');
      var show = categories.indexOf(cat) !== -1;
      row.classList.remove('row-visible', 'row-hidden');
      row.style.animation = '';
      requestAnimationFrame(function () {
        if (show) {
          row.classList.remove('hidden');
          row.classList.add('row-visible');
          row.style.animation = 'fadeInRow 0.5s ease forwards';
          row.style.animationDelay = (index * 0.06) + 's';
        } else {
          row.classList.add('row-hidden');
          row.classList.add('hidden');
        }
      });
    });
    if (contentSection) {
      contentSection.classList.add('content-animate');
      setTimeout(function () { contentSection.classList.remove('content-animate'); }, 600);
    }
    setTimeout(function () {
      if (contentSection) contentSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var nav = link.getAttribute('data-nav');
      showCategory(nav);
    });
  });

  // Initial state: show all (home) without scroll
  if (contentRows.length) {
    setActiveNav('home');
    contentRows.forEach(function (row) {
      row.classList.remove('hidden', 'row-hidden');
      row.classList.add('row-visible');
    });
  }
})();

// Store key for signed-up users (demo only)
var STORAGE_KEY = 'netflix_demo_users';

function getStoredUsers() {
  try {
    var data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function saveUser(email, username, password) {
  var users = getStoredUsers();
  users.push({ email: email, username: username, password: password });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function findUser(email, password) {
  var users = getStoredUsers();
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) return users[i];
  }
  return null;
}

var CURRENT_USER_KEY = 'netflix_demo_current_user';

function setCurrentUser(username) {
  try {
    if (username) sessionStorage.setItem(CURRENT_USER_KEY, username);
    else sessionStorage.removeItem(CURRENT_USER_KEY);
  } catch (e) {}
}

function getCurrentUser() {
  try {
    return sessionStorage.getItem(CURRENT_USER_KEY);
  } catch (e) {
    return null;
  }
}

function updateLandingView() {
  var name = getCurrentUser();
  if (document.body) {
    document.body.classList.remove('landing-view', 'browse-view');
    document.body.classList.add(name ? 'browse-view' : 'landing-view');
  }
}

function updateHeroWelcome() {
  var heroDefault = document.getElementById('heroDefault');
  var heroWelcome = document.getElementById('heroWelcome');
  var welcomeName = document.getElementById('welcomeName');
  var heroSection = heroDefault && heroDefault.closest('.hero');
  var name = getCurrentUser();
  if (name && heroWelcome && welcomeName) {
    welcomeName.textContent = name;
    if (heroDefault) heroDefault.setAttribute('hidden', '');
    heroWelcome.removeAttribute('hidden');
    if (heroSection) heroSection.classList.add('hero-compact');
  } else {
    if (heroDefault) heroDefault.removeAttribute('hidden');
    if (heroWelcome) heroWelcome.setAttribute('hidden', '');
    if (heroSection) heroSection.classList.remove('hero-compact');
  }
  updateLandingView();
}

// Toast
(function () {
  var toast = document.getElementById('signupToast');
  var toastClose = document.getElementById('toastClose');

  window.showSignupToast = function () {
    if (!toast) return;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');
    window.clearTimeout(window._toastTimer);
    window._toastTimer = window.setTimeout(hideToast, 5000);
  };

  function hideToast() {
    if (!toast) return;
    toast.classList.remove('show');
    toast.setAttribute('aria-hidden', 'true');
  }

  if (toastClose) toastClose.addEventListener('click', hideToast);
})();

// Sign Up modal
(function () {
  var signupBtn = document.querySelector('.btn-signup');
  var modal = document.getElementById('signupModal');
  var modalClose = document.getElementById('modalClose');
  var form = document.getElementById('signupForm');
  var emailInput = document.getElementById('signup-email');
  var usernameInput = document.getElementById('signup-username');
  var passwordInput = document.getElementById('signup-password');
  var confirmInput = document.getElementById('signup-confirm');
  var emailError = document.getElementById('emailError');
  var usernameError = document.getElementById('usernameError');
  var passwordError = document.getElementById('passwordError');
  var confirmError = document.getElementById('confirmError');
  var formError = document.getElementById('formError');
  var signupToLogin = document.getElementById('signupToLogin');
  var loginModal = document.getElementById('loginModal');

  if (!modal || !form) return;

  function openModal() {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    clearErrors();
    if (emailInput) emailInput.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function clearErrors() {
    [emailError, usernameError, passwordError, confirmError, formError].forEach(function (el) {
      if (el) el.textContent = '';
    });
    [emailInput, usernameInput, passwordInput, confirmInput].forEach(function (input) {
      if (input) input.classList.remove('input-error');
    });
  }

  function showFieldError(input, message) {
    if (!input || !message) return;
    input.classList.add('input-error');
    if (input.id === 'signup-email' && emailError) emailError.textContent = message;
    if (input.id === 'signup-username' && usernameError) usernameError.textContent = message;
    if (input.id === 'signup-password' && passwordError) passwordError.textContent = message;
    if (input.id === 'signup-confirm' && confirmError) confirmError.textContent = message;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (signupBtn) signupBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  if (signupToLogin && loginModal) {
    signupToLogin.addEventListener('click', function () {
      closeModal();
      document.body.style.overflow = 'hidden';
      loginModal.classList.add('open');
      loginModal.setAttribute('aria-hidden', 'false');
      var loginEmail = document.getElementById('login-email');
      if (loginEmail) loginEmail.focus();
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    var hasError = false;
    var email = (emailInput && emailInput.value) ? emailInput.value.trim() : '';
    var username = (usernameInput && usernameInput.value) ? usernameInput.value.trim() : '';
    var password = passwordInput ? passwordInput.value : '';
    var confirm = confirmInput ? confirmInput.value : '';

    if (!email) {
      showFieldError(emailInput, 'Please enter your email.');
      hasError = true;
    } else if (!isValidEmail(email)) {
      showFieldError(emailInput, 'Please enter a valid email address.');
      hasError = true;
    }

    if (!username) {
      showFieldError(usernameInput, 'Please choose a username.');
      hasError = true;
    } else if (username.length < 3) {
      showFieldError(usernameInput, 'Username must be at least 3 characters.');
      hasError = true;
    }

    if (!password) {
      showFieldError(passwordInput, 'Please create a password.');
      hasError = true;
    } else if (password.length < 6) {
      showFieldError(passwordInput, 'Password must be at least 6 characters.');
      hasError = true;
    }

    if (!confirm) {
      showFieldError(confirmInput, 'Please confirm your password.');
      hasError = true;
    } else if (password !== confirm) {
      showFieldError(confirmInput, 'Passwords do not match.');
      hasError = true;
    }

    if (hasError) {
      if (formError) formError.textContent = 'Please fix the errors above.';
      return;
    }

    saveUser(email, username, password);
    if (formError) formError.textContent = '';
    closeModal();
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
    if (typeof window.showSignupToast === 'function') window.showSignupToast();
  });
})();

// Log In modal
(function () {
  var loginBtn = document.querySelector('.btn-login');
  var modal = document.getElementById('loginModal');
  var modalClose = document.getElementById('loginModalClose');
  var form = document.getElementById('loginForm');
  var emailInput = document.getElementById('login-email');
  var passwordInput = document.getElementById('login-password');
  var emailError = document.getElementById('loginEmailError');
  var passwordError = document.getElementById('loginPasswordError');
  var formError = document.getElementById('loginFormError');
  var loginToSignup = document.getElementById('loginToSignup');
  var signupModal = document.getElementById('signupModal');

  if (!modal || !form) return;

  function openModal() {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    clearErrors();
    if (emailInput) emailInput.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function clearErrors() {
    [emailError, passwordError, formError].forEach(function (el) {
      if (el) el.textContent = '';
    });
    [emailInput, passwordInput].forEach(function (input) {
      if (input) input.classList.remove('input-error');
    });
  }

  function showFieldError(input, message) {
    if (!input || !message) return;
    input.classList.add('input-error');
    if (input.id === 'login-email' && emailError) emailError.textContent = message;
    if (input.id === 'login-password' && passwordError) passwordError.textContent = message;
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (loginBtn) loginBtn.addEventListener('click', openModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  if (loginToSignup && signupModal) {
    loginToSignup.addEventListener('click', function () {
      closeModal();
      document.body.style.overflow = 'hidden';
      signupModal.classList.add('open');
      signupModal.setAttribute('aria-hidden', 'false');
      var signupEmail = document.getElementById('signup-email');
      if (signupEmail) signupEmail.focus();
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    var email = (emailInput && emailInput.value) ? emailInput.value.trim() : '';
    var password = passwordInput ? passwordInput.value : '';

    if (!email) {
      showFieldError(emailInput, 'Please enter your email.');
      if (formError) formError.textContent = 'Please fix the errors above.';
      return;
    }
    if (!isValidEmail(email)) {
      showFieldError(emailInput, 'Please enter a valid email address.');
      if (formError) formError.textContent = 'Please fix the errors above.';
      return;
    }
    if (!password) {
      showFieldError(passwordInput, 'Please enter your password.');
      if (formError) formError.textContent = 'Please fix the errors above.';
      return;
    }

    var user = findUser(email, password);
    if (!user) {
      if (formError) formError.textContent = 'Incorrect email or password.';
      if (emailInput) emailInput.classList.add('input-error');
      if (passwordInput) passwordInput.classList.add('input-error');
      return;
    }

    var displayName = user.username || email;
    setCurrentUser(displayName);
    updateHeroWelcome();
    closeModal();
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
  });
})();

// Show welcome message on page load if user is logged in
(function () {
  if (typeof updateHeroWelcome === 'function') updateHeroWelcome();
  if (typeof updateLandingView === 'function') updateLandingView();
})();

// Landing: email form, Sign In
(function () {
  var landingForm = document.getElementById('landingEmailForm');
  var landingEmailInput = document.getElementById('landingEmail');
  var signupModal = document.getElementById('signupModal');
  var signupEmailInput = document.getElementById('signup-email');

  if (landingForm) {
    landingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = landingEmailInput && landingEmailInput.value ? landingEmailInput.value.trim() : '';
      if (!email) return;
      if (signupModal) {
        signupModal.classList.add('open');
        signupModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (signupEmailInput) {
          signupEmailInput.value = email;
          signupEmailInput.focus();
        }
      }
    });
  }

})();

// Card image fallback: if poster fails to load, show a default so no card is blank
(function () {
  var FALLBACK_POSTER = 'https://picsum.photos/seed/movieposter/500/281';
  document.querySelectorAll('.card-img').forEach(function (div) {
    var style = div.getAttribute('style') || '';
    var match = style.match(/background-image:\s*url\(['"]?([^'")]+)['"]?\)/);
    if (!match) return;
    var src = match[1];
    var img = document.createElement('img');
    img.alt = '';
    img.src = src;
    img.onerror = function () {
      this.onerror = null;
      this.src = FALLBACK_POSTER;
    };
    div.appendChild(img);
  });
})();

// Search: open overlay, filter by title, show results
(function () {
  var searchBtn = document.getElementById('searchBtn');
  var searchOverlay = document.getElementById('searchOverlay');
  var searchInput = document.getElementById('searchInput');
  var searchClose = document.getElementById('searchClose');
  var searchResults = document.getElementById('searchResults');

  if (!searchOverlay || !searchInput) return;

  function openSearch() {
    searchOverlay.classList.add('open');
    searchOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    searchInput.value = '';
    searchResults.innerHTML = '<p class="search-no-results">Type to search for movies and shows.</p>';
    setTimeout(function () { searchInput.focus(); }, 100);
  }

  function closeSearch() {
    searchOverlay.classList.remove('open');
    searchOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function runSearch() {
    var q = searchInput.value.trim().toLowerCase();
    var cards = document.querySelectorAll('.content-row .card');
    var matches = [];

    cards.forEach(function (card) {
      var titleEl = card.querySelector('.card-title');
      var imgEl = card.querySelector('.card-img');
      if (!titleEl) return;
      var title = titleEl.textContent || '';
      if (!q) {
        matches.push({ title: title, bg: imgEl ? (imgEl.style.backgroundImage || '') : '' });
        return;
      }
      if (title.toLowerCase().indexOf(q) !== -1)
        matches.push({ title: title, bg: imgEl ? (imgEl.style.backgroundImage || '') : '' });
    });

    if (!q) {
      searchResults.innerHTML = '<p class="search-no-results">Type to search for movies and shows.</p>';
      return;
    }

    if (matches.length === 0) {
      searchResults.innerHTML = '<p class="search-no-results">No titles found for "' + searchInput.value + '".</p>';
      return;
    }

    var html = '';
    matches.forEach(function (m) {
      var bg = m.bg ? ' style="background-image: ' + m.bg + '"' : '';
      html += '<div class="search-result-card"><div class="card-img"' + bg + '></div><span class="card-title">' + escapeHtml(m.title) + '</span></div>';
    });
    searchResults.innerHTML = html;
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  searchBtn.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);
  searchInput.addEventListener('input', runSearch);
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSearch();
  });
  searchOverlay.addEventListener('click', function (e) {
    if (e.target === searchOverlay) closeSearch();
  });
})();
