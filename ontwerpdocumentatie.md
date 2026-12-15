# Ontwerpdocumentatie – Eigen Regie

## Doel
Een toegankelijke app-achtige website met dezelfde groene, crème en koraalkleurige vormgeving als het eerdere ontwerp. De leeftijdsaanduiding is niet zichtbaar in het ontwerp. De inhoud is bedoeld voor de afgesproken doelgroep.

## Drie gebruikerswensen
1. Als gebruiker wil ik eerst een korte introductie en duidelijke informatieknoppen zien, zodat ik weet waar ik kan beginnen.
2. Als gebruiker wil ik dat iedere knop naar een eigen overzichtelijke pagina gaat, zodat ik makkelijk kan navigeren.
3. Als gebruiker wil ik een werkende gespreksstarter en keuzefunctie, zodat ik hulp krijg bij het bespreken van anticonceptie.

## Pagina's
- Startscherm: `index.html`
- Introductie/overzicht: `start-info.html`
- Situaties: `situaties.html`
- Gespreksstarter: `gesprek.html`
- Magazine en PDF: `magazine.html`
- Bronnen: `bronnen.html`
- Extra steun: `steun.html`

## Navigatie en schetsen
De vaste navigatiebalk staat onderaan, zoals in een mobiele app. De bestaande papieren schermschetsen en navigatietekening zijn opgenomen in deze map. De app heeft daarnaast een PWA-manifest, iconen en service worker voor installatie via HTTPS.

## Keuzelogica
De JavaScript in `app.js` voert de logica lokaal uit:
```text
variabele situatie = keuze
als situatie = partner
  toon tekst A
anders als situatie = vrienden
  toon tekst B
anders
  toon tekst C
```
De teksten en logica zijn rechtstreeks aanpasbaar in `app.js`. AI is niet nodig om de code uit te voeren.

## Belemmeringen
Schaamte, groepsdruk, verkeerde informatie op sociale media, angst voor de mening van anderen en moeite om anticonceptie met een partner te bespreken zijn verwerkt in de inhoud.

## Contact
`123schooldedyk@dagelijkse.com` is een fictief voorbeeldadres en kan onbereikbaar zijn. Het is geen login of toegangscode. De website is openbaar toegankelijk.

## Bronnen
- https://sense.info/
- https://www.rutgers.nl/themas/anticonceptie/
- https://www.soaaids.nl/
- https://www.ggdfryslan.nl/seksualiteit-soa/jongeren/
- https://www.thuisarts.nl/

Algemene voorlichting, geen persoonlijk medisch advies. Het condoom helpt ook beschermen tegen soa's; andere anticonceptiemethoden doen dat niet.
