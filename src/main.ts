// WSPOLNY KONTRAKT: nazwy zmiennych i funkcji uzgadnia caly zespol.
const MAKS_ENERGIA = 10;
let pokoj = 1;
let energia = MAKS_ENERGIA;
let karta = false;
let bezpiecznik = false;
let zasilanie = false;
let koniec = false;
let wygrana = false;

function wypisz(komunikat) {
  const komunikaty = document.getElementById("komunikaty");

  const p = document.createElement("p");
  p.textContent = komunikat;
  komunikaty.appendChild(p);
}

function czyszczenie() {
  document.getElementById("komunikaty").textContent = "";
}

function zmienDom() {
  document.getElementById("pokoj").textContent = nazwaPokoju(pokoj);
  document.getElementById("energia").textContent =
    `Energia ${energia}/${MAKS_ENERGIA}`;

  let przedmioty = [];

  if (karta) {
    przedmioty.push("karta");
  }
  if (bezpiecznik) {
    przedmioty.push("bezpiecznik");
  }

  document.getElementById("przedmioty").textContent = przedmioty.length
    ? `Dostepne przedmioty: ${przedmioty.join(",")}`
    : `Brak`;
}

// SEKCJA 0 — GOTOWY SILNIK NAUCZYCIELA
function start() {
  pokoj = 1;
  energia = MAKS_ENERGIA;
  karta = false;
  bezpiecznik = false;
  zasilanie = false;
  koniec = false;
  wygrana = false;

  czyszczenie();
  wypisz("UCIECZKA Z SERWEROWNI. Zasilanie awaryjne wystarczy na 10 tur.");
  zmienDom();
  pomoc();
  rozejrzyj();
}

function zakonczTure() {
  energia = energia - 1;
  wypisz("Pozostala energia: " + energia);
  if (wygrana) {
    wypisz("WYGRANA! Drzwi otwarte. Mozesz wrocic do domu.");
  } else if (energia === 0) {
    koniec = true;
    wypisz("PRZEGRANA. Zasilanie awaryjne padlo. Wpisz start().");
  }
  zmienDom();
}

// SEKCJA A — INFORMACJE I MAPA
function nazwaPokoju(numer) {
  // TODO A1: switch; zwroc nazwe pokoju jako tekst.
  switch (numer) {
    case 1: {
      return "Recepcja";
      break;
    }
    case 2: {
      return "Magazyn";
      break;
    }
    case 3: {
      return "Serwerownia";
      break;
    }
    case 4: {
      return "Wyjscie";
      break;
    }
    default: {
      return "Nieznane pomieszczenie!";
      break;
    }
  }
}
function pomoc() {
  wypisz(
    'Dostepne: start(), pomoc(), status(), mapa(), rozejrzyj(), idz("prawo"), idz("lewo"), akcja("karta"), akcja("bezpiecznik"), akcja("napraw"), akcja("wyjdz")',
  );
  wypisz(
    "Kazdy ruch i akcje kosztuja 1 energie. Ogladanie mapy, pomoc, stan i opisy sa bezplatne. Literówka, ruch w ścianę, ponowne zabranie przedmiotu i akcja bez spełnionych warunków są bezpłatne.",
  );
  wypisz("Gdy energia wyniesie zero, UMIERASZ");
  // TODO A5: dopisz pozostale kierunki i akcje oraz zasade kosztu.
}
function status() {
  // TODO A3: wypisz pokoj, energie, przedmioty, zasilanie i stan gry.
  wypisz(`Pokoj: ${pokoj}`);
  wypisz(`Energia: ${energia} z 10`);
  if (karta && bezpiecznik) {
    wypisz(`Przedmiot/y: Karta i Bezpiecznik`);
  } else if (karta && !bezpiecznik) {
    wypisz(`Przedmiot/y: Karta`);
  } else if (!karta && bezpiecznik) {
    wypisz(`Przedmiot/y: Bezpiecznik`);
  } else {
    wypisz(`Przedmiot/y: Brak`);
  }
  wypisz("Zasilanie: " + (zasilanie ? "Włączone" : "Wyłączone"));
  wypisz("Karta: " + (karta ? "Posiadzasz" : "Brak"));
}
function mapa() {
  // TODO A2: petla for od 1 do 4; nazwa i znacznik aktualnego pokoju.
  for (let i = 1; i <= 4; i++) {
    if (i == pokoj) {
      wypisz(`${i} ${nazwaPokoju(i)} <- Jestes tutaj`);
    } else {
      wypisz(`${i} ${nazwaPokoju(i)}`);
    }
  }
}
function rozejrzyj() {
  // TODO A4: switch(pokoj); opis zgodny ze stanem przedmiotow.
  switch (pokoj) {
    case 1: {
      if (!karta) {
        wypisz("Karta lezy na biurku!");
        break;
      } else {
        wypisz("Nic ciekawego, recepcja swieci pustkami...");
        break;
      }
    }
    case 2: {
      if (!bezpiecznik && !zasilanie) {
        wypisz("Na polce lezy przykurzony bezpiecznik, oby jescze dzialal");
        break;
      } else {
        wypisz("W magazynie widzisz tylko stare kable i komputery");
        break;
      }
    }
    case 3: {
      if (zasilanie) {
        wypisz("Zasilanie przywrocone! Juz niedlugo sie wydostaniesz");
        break;
      } else {
        wypisz("Zasilanie nadal nie dziala...");
        break;
      }
    }
    case 4: {
      wypisz("Do wyjscia potrzebujesz karty i dzialajacego zasilania, gotowy?");
      break;
    }
  }
}

// SEKCJA B — RUCH
function idz(kierunek) {
  // TODO B1: zablokuj ruch po koncu gry.
  if (koniec) {
    wypisz("Gra zakonczona");
    return;
  }
  // TODO B2: switch kierunku; oblicz kandydat na nowy pokoj.
  let nastepnyPokoj = pokoj;
  switch (kierunek) {
    case "prawo":
      nastepnyPokoj++;
      break;
    case "lewo":
      nastepnyPokoj--;
      break;
    default:
      wypisz("Podaj kierunek 'prawo' lub 'lewo'");
      return;
  }

  // TODO B3: odrzuc pokoj poza 1..4 i nieznany kierunek bez kosztu.
  if (nastepnyPokoj < 1 || nastepnyPokoj > 4) {
    wypisz("Nie mozesz isc dalej!");
    return;
  }
  // TODO B4: zapisz poprawny pokoj, rozejrzyj(), zakonczTure().
  pokoj = nastepnyPokoj;

  rozejrzyj();
  zakonczTure();
}

// SEKCJA C — PRZEDMIOTY I WYGRANA
function akcja(co) {
  // TODO C1: zablokuj akcje po koncu gry.
  if (koniec) {
    wypisz("Gra zakonczona");
    return;
  }
  // TODO C2: switch: karta / bezpiecznik / napraw / wyjdz.
  // TODO C2: przed zmiana sprawdz pokoj i wymagany stan.
  switch (co) {
    case "karta":
      if (pokoj !== 1 || karta) {
        wypisz("Tutaj nie ma karty do zabrania.");
        return;
      }
      karta = true;
      wypisz("Zabierasz karte.");
      break;

    case "bezpiecznik":
      if (pokoj !== 2 || bezpiecznik) {
        wypisz("Tutaj nie ma bezpiecznika do zabrania.");
        return;
      }
      bezpiecznik = true;
      wypisz("Zabierasz bezpiecznik.");
      break;

    case "napraw":
      if (pokoj !== 3 || !bezpiecznik || zasilanie) {
        wypisz(
          `Nie mozna wykonac zadania${zasilanie ? " - Zasilanie dziala" : !bezpiecznik ? " - Nie masz bezpiecznika" : ""}`,
        );
        return;
      }
      wypisz("Naprawa wykonana");

      bezpiecznik = false;
      zasilanie = true;
      break;

    case "wyjdz":
      if (pokoj !== 4 || !karta || !zasilanie) {
        wypisz(
          `Nie mozna wyjsc${!karta ? " - Nie masz karty" : !zasilanie ? " - Zasilanie nie dziala" : ""}`,
        );
        return;
      }
      wygrana = true;
      koniec = true;
      break;

    default:
      wypisz("Nie ma takiej akcji");
      pomoc();
      return;
  }
  // TODO C3: przy odrzuceniu return; przy sukcesie break.
  // TODO C3: po switch jedno zakonczTure().
  zakonczTure();
  // TODO C4: wygrana i koniec ustawione przed rozliczeniem tury!
}

document.getElementById("lewo").addEventListener("click", () => {
  idz("lewo");
});

document.getElementById("prawo").addEventListener("click", () => {
  idz("prawo");
});

document.getElementById("karta").addEventListener("click", () => {
  akcja("karta");
});

document.getElementById("bezpiecznik").addEventListener("click", () => {
  akcja("bezpiecznik");
});

document.getElementById("napraw").addEventListener("click", () => {
  akcja("napraw");
});

document.getElementById("wyjdz").addEventListener("click", () => {
  akcja("wyjdz");
});

document.getElementById("status").addEventListener("click", () => {
  status();
});

document.getElementById("mapa").addEventListener("click", () => {
  mapa();
});

document.getElementById("pomoc").addEventListener("click", () => {
  pomoc();
});

document.getElementById("start").addEventListener("click", () => {
  start();
});

start();
