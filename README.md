# Eigen Regie – app-achtige versie

## Bekijken
Open `index.html` in een moderne browser. Elke hoofdknop opent een eigen pagina:
- `index.html` – startscherm met informatiekaarten
- `start-info.html` – introductie en overzicht van alle informatiepagina's
- `situaties.html` – werkende situatieskeuze (partner/vrienden/anders)
- `gesprek.html` – werkende gespreksstarter met kopieerfunctie
- `magazine.html` – magazinepagina met PDF-link
- `bronnen.html` – betrouwbare informatiebronnen
- `steun.html` – contact en hulporganisaties

## Als downloadbare app
De map bevat een webmanifest, app-iconen en een service worker. Om de app als installeerbare webapp (PWA) aan te bieden, plaats je de bestanden op een HTTPS-webserver. Open de website op een ondersteunde telefoon en kies in de browser 'Toevoegen aan beginscherm' of 'Installeren'. Bij rechtstreeks openen als lokaal bestand werkt de website, maar installeren en offline cache werken dan niet.

## Aanpassen
- Teksten en keuzelogica: `app.js`
- Vormgeving: `style.css`
- Contactadres: `steun.html`

## Let op
`123schooldedyk@dagelijkse.com` is fictief en mogelijk niet bereikbaar. Vervang dit adres voordat de app echt wordt gepubliceerd. De inhoud is algemene voorlichting en geen persoonlijk medisch advies.
