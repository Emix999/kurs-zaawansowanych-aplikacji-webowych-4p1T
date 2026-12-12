# Zgłoszenie gry do katalogu

Responsywna strona klubu gier planszowych. Formularz pozwala wpisać nazwę gry, liczbę graczy, kategorię, cenę i dostępność do wypożyczenia. JavaScript sprawdza poprawność danych, pokazuje komunikat o zgłoszeniu i czyści formularz. Katalog po prawej zawiera przykładowe gry.

## Uruchomienie

Wymagany jest Node.js. W terminalu przejdź do katalogu projektu, zainstaluj zależności i uruchom serwer:

```powershell
cd strony/mb-10-zgloszenie-gry
npm install
npm start
```

Otwórz [http://localhost:3000](http://localhost:3000). Serwer Express udostępnia lokalne pliki Bootstrapa z `node_modules/bootstrap/dist` pod ścieżką `/bootstrap` oraz stronę z katalogu `public`. Katalog `node_modules` jest pomijany przez Git.

## Struktura projektu

```text
mb-10-zgloszenie-gry/
├── .gitignore          wyklucza node_modules
├── README.md           dokumentacja projektu
├── package.json        konfiguracja npm i skrypt start
├── package-lock.json   dokładne wersje zależności
├── serwer.js           serwer Express i pliki statyczne
├── public/
│   ├── index.html      formularz, tabela i komponenty
│   └── skrypt.js       walidacja i komunikaty formularza
└── docs/
    └── zrzuty/
        ├── walidacja.png   formularz i tabela na szerokim ekranie
        ├── zgloszenie.png  potwierdzenie prawidłowego zgłoszenia
        └── waski.png       układ na wąskim ekranie
```

## Interfejs

| Element strony | Komponent | Klasy |
|---|---|---|
| Pole nazwy | etykieta i pole tekstowe | `form-label`, `form-control` |
| Minimalna i maksymalna liczba graczy | pola liczbowe | `form-label`, `form-control`, `row g-3`, `col-6` |
| Kategoria | lista wyboru | `form-select` |
| Cena | pole w grupie wejściowej | `input-group has-validation`, `form-control`, `input-group-text` |
| Dostępność do wypożyczenia | przełącznik | `form-check form-switch`, `form-check-input`, `form-check-label` |
| Błędy walidacji | informacja pod polem | `invalid-feedback`, `is-invalid` |
| Poprawne pole | stan walidacji | `is-valid` |
| Potwierdzenie zgłoszenia | alert | `alert alert-success alert-dismissable`, `d-none` |
| Katalog gier | responsywna tabela | `table-responsive`, `table table-striped table-hover aling-middle`, `table-dark`, `text-end` |
| Układ formularza i katalogu | siatka Bootstrapa | `container`, `row g-4`, `col-12 col-lg-5`, `col-12 col-lg-7` |

Na ekranach węższych niż punkt `lg` formularz i tabela są ułożone jeden pod drugim. Od 992 px zajmują dwie kolumny. Pola minimalnej i maksymalnej liczby graczy pozostają obok siebie.

## Walidacja

| Pole | Warunek poprawności |
|---|---|
| Nazwa gry | Po usunięciu białych znaków z początku i końca ma co najmniej 2 znaki. |
| Min. graczy | Wartość liczbowa wynosi co najmniej 1. |
| Maks. graczy | Wartość jest co najmniej równa minimum i wynosi co najmniej 1. |
| Kategoria | Wybrano kategorię z listy. |
| Cena | Wartość jest dodatnią liczbą całkowitą. |

Po wysłaniu formularza poprawne pola otrzymują klasę `is-valid`, a niepoprawne `is-invalid`. Przy poprawnych danych pojawia się zielony alert z nazwą gry, ceną i informacją o dostępności; formularz zostaje wyczyszczony. Alert można zamknąć przyciskiem „Zamknij”, a przycisk „Wyczyść” resetuje formularz i oznaczenia walidacji.

## Zrzuty ekranu

Szeroki ekran z formularzem i tabelą:

![Formularz i katalog na szerokim ekranie](docs/zrzuty/walidacja.png)

Potwierdzenie poprawnego zgłoszenia:

![Alert po zgłoszeniu gry i wyczyszczony formularz](docs/zrzuty/zgloszenie.png)

Układ na wąskim ekranie:

![Formularz i tabela ułożone pionowo na wąskim ekranie](docs/zrzuty/waski.png)

## Autor

Emix999
