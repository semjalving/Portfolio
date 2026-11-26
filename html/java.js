
const knop = document.getElementById('themaknop');
const root = document.documentElement;

function updateKnop() {
  if (!knop) return;
  const donker = root.getAttribute('data-theme') === 'dark';
  knop.textContent = donker ? '☀️' : '🌙';
}

if (knop) {
  knop.addEventListener('click', () => {
    const nieuw = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nieuw);
    try {
      if (localStorage.getItem('cookies') === 'ja') {
        localStorage.setItem('thema', nieuw);
      }
    } catch (e) {}
    updateKnop();
  });
}

updateKnop();

// 2. Cookie-keuze
function leesCookieKeuze() {
  try {
    return localStorage.getItem('cookies');
  } catch (e) {
    return null;
  }
}

function slaCookieKeuzeOp(waarde) {
  try {
    localStorage.setItem('cookies', waarde);
    if (waarde === 'nee') {
      localStorage.removeItem('thema');
    }
  } catch (e) {}
}

if (leesCookieKeuze() === null) {
  const akkoord = confirm(
    'Deze website gebruikt cookies om je voorkeuren (zoals de donkere modus) te onthouden.\n\n' +
    'OK = cookies toestaan\n' +
    'Annuleren = cookies weigeren'
  );

  if (akkoord) {
    console.log('Gebruiker heeft de cookies geaccepteerd');
  } else {
    console.log('Gebruiker heeft de cookies geweigerd');
  }

  slaCookieKeuzeOp(akkoord ? 'ja' : 'nee');
}

const cookieLink = document.getElementById('cookie-reset');

if (cookieLink) {
  cookieLink.addEventListener('click', (e) => {
    e.preventDefault();
    try {
      localStorage.removeItem('cookies');
    } catch (err) {}
    location.reload();
  });
}

function geefBegroeting() {
  const uur = new Date().getHours();

  if (uur >= 6 && uur < 12) {
    return 'Goedemorgen';
  } else if (uur >= 12 && uur < 18) {
    return 'Goedemiddag';
  } else if (uur >= 18 && uur < 24) {
    return 'Goedenavond';
  } else {
    return 'Goedenacht';
  }
}

const begroeting = document.getElementById('begroeting');

if (begroeting) {
  begroeting.textContent = geefBegroeting() + '!';
}

const menuKnop = document.getElementById('menu-toggle');
const navigatie = document.getElementById('nav-links');

if (menuKnop && navigatie) {
    menuKnop.addEventListener('click', function () {
        const menuIsOpen = navigatie.classList.toggle('menu-open');

        menuKnop.setAttribute('aria-expanded', menuIsOpen);
        menuKnop.setAttribute(
            'aria-label',
            menuIsOpen ? 'Menu sluiten' : 'Menu openen'
        );
    });

    navigatie.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navigatie.classList.remove('menu-open');
            menuKnop.setAttribute('aria-expanded', 'false');
            menuKnop.setAttribute('aria-label', 'Menu openen');
        });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            navigatie.classList.remove('menu-open');
            menuKnop.setAttribute('aria-expanded', 'false');
            menuKnop.setAttribute('aria-label', 'Menu openen');
        }
    });
}
const projectKaarten = document.querySelectorAll('.project-card[data-deadline]');

function updateKaart(kaart) {
  const deadline = new Date(kaart.dataset.deadline);
  const verschil = deadline - new Date();

  const dagen = kaart.querySelector('.cd-dagen');
  const uren = kaart.querySelector('.cd-uren');
  const minuten = kaart.querySelector('.cd-minuten');
  const seconden = kaart.querySelector('.cd-seconden');
  const melding = kaart.querySelector('.countdown-melding');

  if (isNaN(deadline)) {
    melding.textContent = 'Ongeldige datum, controleer data-deadline.';
    return;
  }

  if (verschil <= 0) {
    dagen.textContent = '0';
    uren.textContent = '00';
    minuten.textContent = '00';
    seconden.textContent = '00';
    melding.textContent = 'De inleverdatum is verstreken.';
    return;
  }

  melding.textContent = '';
  dagen.textContent = Math.floor(verschil / (1000 * 60 * 60 * 24));
  uren.textContent = String(Math.floor(verschil / (1000 * 60 * 60)) % 24).padStart(2, '0');
  minuten.textContent = String(Math.floor(verschil / (1000 * 60)) % 60).padStart(2, '0');
  seconden.textContent = String(Math.floor(verschil / 1000) % 60).padStart(2, '0');
}

if (projectKaarten.length > 0) {
  projectKaarten.forEach((kaart) => {
    const deadline = new Date(kaart.dataset.deadline);
    const tekst = kaart.querySelector('.deadline-tekst');
    if (tekst && !isNaN(deadline)) {
      tekst.textContent = deadline.toLocaleDateString('nl-NL', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    }
    updateKaart(kaart);
  });

  setInterval(() => {
    projectKaarten.forEach(updateKaart);
  }, 1000);
}

const contactFormulier = document.getElementById('contact-formulier');
const formulierMelding = document.getElementById('formulier-melding');

if (contactFormulier) {
  contactFormulier.addEventListener('submit', async (e) => {
    e.preventDefault();
    formulierMelding.textContent = 'Bezig met versturen...';

    try {
      const response = await fetch(contactFormulier.action, {
        method: 'POST',
        body: new FormData(contactFormulier),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        formulierMelding.textContent = 'Bedankt! Je bericht is verstuurd.';
        contactFormulier.reset();
      } else {
        formulierMelding.textContent = 'Er ging iets mis. Probeer het later opnieuw.';
      }
    } catch (err) {
      formulierMelding.textContent = 'Geen verbinding. Probeer het later opnieuw.';
    }
  });
}

