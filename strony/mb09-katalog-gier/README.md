# Katalog gier planszowych

Responsywna strona klubu gier planszowych przygotowana w HTML, JavaScript i Bootstrapie 5.3. Zawiera menu nawigacyjne, komunikat, listę kategorii, sześć kart gier oraz okno modalne z opisem wybranej gry.

## Uruchomienie

Wymagany jest Node.js. W terminalu przejdź do katalogu projektu, zainstaluj zależności i uruchom serwer:

```powershell
cd strony/mb09-katalog-gier
npm install
npm start
```

Otwórz [http://localhost:3000](http://localhost:3000). Serwer Express udostępnia lokalne pliki Bootstrapa z `node_modules/bootstrap/dist` pod ścieżką `/bootstrap` oraz stronę z katalogu `public`. Katalog `node_modules` jest pomijany przez Git.

## Struktura projektu

```text
mb09-katalog-gier/
├── .gitignore          wyklucza node_modules
├── README.md           dokumentacja projektu
├── package.json        konfiguracja npm i skrypt start
├── package-lock.json   dokładne wersje zależności
├── serwer.js           serwer Express i pliki statyczne
├── public/
│   ├── index.html      strona i komponenty interfejsu
│   └── skrypt.js       uzupełnianie treści okna modalnego
└── docs/
    └── zrzuty/
        ├── szeroki.png  widok strony przy 1400 px
        ├── menu.png     rozwinięte menu na wąskim ekranie
        └── okno.png     okno szczegółów wybranej gry
```

## Interfejs

| Element strony | Komponent | Klasy |
|---|---|---|
| Menu nawigacyjne | navbar i zwijane menu | `navbar navbar-expand-lg`, `navbar-toggler`, `collapse navbar-collapse` |
| Komunikat o katalogu | alert | `alert alert-info alert-dismissible fade show` |
| Kategorie | lista grup | `list-group`, `list-group-item`, `list-group-item-action`, `active` |
| Liczby i etykiety | odznaki | `badge`, `text-bg-*`, `rounded-pill` |
| Karty gier | card | `card`, `card-body`, `card-title`, `card-subtitle`, `card-text`, `card-footer` |
| Przycisk szczegółów | button | `btn btn-primary btn-sm` |
| Szczegóły gry | modal | `modal`, `modal-dialog`, `modal-content`, `modal-header`, `modal-body`, `modal-footer` |
| Układ strony i kart | siatka Bootstrapa | `container`, `row`, `g-*`, `col-12`, `col-md-6`, `col-lg-3`, `col-lg-9`, `col-xl-4` |

Menu zwija się poniżej punktu `lg` (992 px); przycisk wskazuje element menu przez `data-bs-target="#menu"`. Alert można zamknąć przyciskiem z `data-bs-dismiss="alert"`. Lista kategorii pokazuje liczbę gier przy każdej pozycji. Karty wyświetlają tytuł, wydawcę, liczbę graczy, kategorię i cenę. Układ kart ma jedną kolumnę na wąskich ekranach, dwie od `md` (768 px) i trzy od `xl` (1200 px). Przy szerokości `lg` (992 px) kategorie przechodzą do kolumny po lewej stronie katalogu.

Przycisk „Szczegóły” przekazuje nazwę i opis gry przez atrybuty `data-nazwa` i `data-opis`. `skrypt.js` wpisuje te wartości do okna modalnego podczas zdarzenia `show.bs.modal`. Bootstrap Bundle obsługuje rozwijanie menu, zamykanie alertu i modal. Atrybuty `aria-*` opisują kontrolki oraz relację między przyciskiem i menu lub oknem.

## Zrzuty ekranu

Widok szeroki (1400 px):

![Katalog gier na szerokim ekranie](docs/zrzuty/szeroki.png)

Menu na wąskim ekranie po rozwinięciu:

![Rozwinięte menu na wąskim ekranie](docs/zrzuty/menu.png)

Okno szczegółów gry:

![Okno modalne ze szczegółami gry](docs/zrzuty/okno.png)

## Autor

Emix999
