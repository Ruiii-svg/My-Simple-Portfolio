const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const rotatingWord = document.querySelector('#rotating-word');
const words = ['the web', 'good ideas', 'quiet details', 'what comes next'];

if (rotatingWord && !reduceMotion) {
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const word = words[wordIndex];
    charIndex += deleting ? -1 : 1;
    rotatingWord.textContent = word.slice(0, charIndex);

    if (!deleting && charIndex === word.length) {
      deleting = true;
      window.setTimeout(tick, 1800);
      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }

    window.setTimeout(tick, deleting ? 45 : 90);
  };

  window.setTimeout(tick, 2200);
}

const profilePhoto = document.querySelector('#profile-photo');
const profileInitials = document.querySelector('#profile-initials');
const profilePhotoButton = document.querySelector('#profile-photo-button');
const profilePhotoInput = document.querySelector('#profile-photo-input');
const profilePhotoStatus = document.querySelector('#profile-photo-status');
const profilePhotoStorageKey = 'portfolio-profile-photo';
const maxProfilePhotoSize = 5 * 1024 * 1024;

if (profilePhoto && profileInitials && profilePhotoButton && profilePhotoInput && profilePhotoStatus) {
  try {
    const savedPhoto = window.localStorage.getItem(profilePhotoStorageKey);
    if (savedPhoto) {
      profilePhoto.src = savedPhoto;
      profilePhoto.hidden = false;
      profileInitials.hidden = true;
      profilePhotoButton.textContent = 'Change photo';
    }
  } catch {
    profilePhotoStatus.textContent = 'Could not load the saved profile picture.';
  }

  profilePhotoButton.addEventListener('click', () => profilePhotoInput.click());

  profilePhotoInput.addEventListener('change', () => {
    const file = profilePhotoInput.files && profilePhotoInput.files[0];
    profilePhotoInput.value = '';

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      profilePhotoStatus.textContent = 'Choose an image file to use as your profile picture.';
      return;
    }

    if (file.size > maxProfilePhotoSize) {
      profilePhotoStatus.textContent = 'Choose an image smaller than 5 MB.';
      return;
    }

    const reader = new FileReader();
    reader.addEventListener('load', () => {
      if (typeof reader.result !== 'string') {
        profilePhotoStatus.textContent = 'Could not read that image. Please try another file.';
        return;
      }

      profilePhoto.src = reader.result;
      profilePhoto.hidden = false;
      profileInitials.hidden = true;
      profilePhotoButton.textContent = 'Change photo';

      try {
        window.localStorage.setItem(profilePhotoStorageKey, reader.result);
        profilePhotoStatus.textContent = 'Profile picture updated.';
      } catch {
        profilePhotoStatus.textContent = 'Picture updated for this visit, but could not be saved in this browser.';
      }
    });

    reader.addEventListener('error', () => {
      profilePhotoStatus.textContent = 'Could not read that image. Please try another file.';
    });

    reader.readAsDataURL(file);
  });
}

const revealTargets = document.querySelectorAll('.profile-card, .hero-meta, .hero-title, .hero-bottom');

if (!reduceMotion && 'IntersectionObserver' in window) {
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    element.style.transitionDelay = `${index * 90}ms`;
  });

  requestAnimationFrame(() => {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  });
}

const glow = document.querySelector('.cursor-glow');

if (glow && !reduceMotion) {
  window.addEventListener('pointermove', (event) => {
    glow.style.setProperty('--mx', `${event.clientX}px`);
    glow.style.setProperty('--my', `${event.clientY}px`);
  });
}
