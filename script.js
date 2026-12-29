// Dnevnik dogodkov – primer za predmet Spletno programiranje (AMEU, 2026/27)
//
// Stanje aplikacije je seznam dogodkov (spremenljivka dogodki).
// Pravilo: najprej spremenimo stanje, ga shranimo, nato iz njega znova narišemo seznam (prikazi).

const KLJUC = 'dogodki-vajaA';   // ime zapisa v localStorage

// Elementi strani (DOM), ki jih potrebujemo
const obrazec = document.querySelector('#obrazec');
const poljeNaziv = document.querySelector('#naziv');
const poljeLokacija = document.querySelector('#lokacija');
const poljeDatum = document.querySelector('#datum');
const seznam = document.querySelector('#seznam');
const stevec = document.querySelector('#stevec');
const prazno = document.querySelector('#prazno');

// Stanje: ob zagonu ga preberemo iz brskalnika
let dogodki = nalozi();

// Prebere shranjene dogodke; če jih še ni, vrne prazen seznam.
function nalozi() {
  const shranjeno = localStorage.getItem(KLJUC);
  if (!shranjeno) return [];
  try {
    return JSON.parse(shranjeno);
  } catch {
    return [];
  }
}

// localStorage hrani samo besedilo, zato seznam pretvorimo v JSON.
function shrani() {
  localStorage.setItem(KLJUC, JSON.stringify(dogodki));
}

function dodajDogodek(naziv, lokacija, datum) {
  const dogodek = { id: Date.now(), naziv, lokacija, datum };
  dogodki.push(dogodek);
  shrani();
  return dogodek;
}

function izbrisiDogodek(id) {
  dogodki = dogodki.filter((d) => d.id !== id);
  shrani();
}

// »2026-12-11« → »11. 12. 2026«
function lepDatum(iso) {
  const [leto, mesec, dan] = iso.split('-');
  return `${Number(dan)}. ${Number(mesec)}. ${leto}`;
}

// Iz stanja nariše seznam: urejen po nazivu.
function prikazi() {
  seznam.replaceChildren();
  const urejeni = [...dogodki].sort((a, b) => a.naziv.localeCompare(b.datum));

  for (const d of urejeni) {
    const vrstica = document.createElement('li');

    const besedilo = document.createElement('span');
    const lokacijaDel = d.lokacija ? ` (${d.lokacija})` : '';
    besedilo.textContent = `${lepDatum(d.datum)} – ${d.naziv}${lokacijaDel}`;

    const gumb = document.createElement('button');
    gumb.type = 'button';
    gumb.textContent = 'Izbriši';
    gumb.setAttribute('aria-label', `Izbriši dogodek ${d.naziv}`);
    gumb.addEventListener('click', () => {
      izbrisiDogodek(d.id);
      prikazi();
    });

    vrstica.append(besedilo, gumb);
    seznam.append(vrstica);
  }

  stevec.textContent = `(${dogodki.length})`;
  prazno.hidden = dogodki.length > 0;
}

// Dogodek → funkcija → sprememba DOM
obrazec.addEventListener('submit', (e) => {
  e.preventDefault();
  dodajDogodek(poljeNaziv.value.trim(), poljeLokacija.value.trim(), poljeDatum.value);
  obrazec.reset();
  poljeNaziv.focus();
  prikazi();
});

prikazi();
