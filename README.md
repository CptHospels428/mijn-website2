# Haakatelier De Rooie Deksel

Een complete, responsieve website voor een kleine haakwebshop. De site gebruikt alleen HTML, CSS en JavaScript en is direct geschikt voor GitHub Pages.

## Lokaal starten

De homepage kan direct worden geopend via `index.html`. De productcatalogus heeft daarvoor een ingebouwde reservekopie van de productgegevens.

Voor de normale ontwikkelomgeving (en om `products.json` echt via `fetch()` te laden) start je een eenvoudige lokale server:

```bash
python -m http.server 8000
```

Open daarna `http://localhost:8000`. Met VS Code/VSCodium kan ook de extensie **Live Server** worden gebruikt.

## Publiceren met GitHub Pages

1. Plaats alle bestanden in een GitHub-repository.
2. Open in GitHub **Settings → Pages**.
3. Kies onder **Build and deployment** voor **Deploy from a branch**.
4. Selecteer de branch `main` en map `/ (root)`.
5. Klik op **Save**. Na enkele minuten staat de site online via de getoonde URL.

Alle paden in het project zijn relatief, waardoor de site ook goed werkt in een projectsubmap.

## Product toevoegen of aanpassen

Producten staan in [`data/products.json`](data/products.json). Kopieer een bestaand object en pas de waarden aan:

```json
{
  "id": "unieke-korte-naam",
  "naam": "Naam van het product",
  "categorie": "Tassen & manden",
  "omschrijving": "Korte omschrijving.",
  "prijs": "€ 19,50",
  "afbeelding": "images/bestandsnaam.jpg",
  "marktplaatsUrl": "https://www.marktplaats.nl/jouw-advertentie"
}
```

Gebruik voor de categorie een bestaande categorienaam, zodat het filter blijft werken. Werk ook `PRODUCT_FALLBACK` in `js/script.js` bij als de catalogus ook bij direct openen via `file://` actueel moet blijven.

## Afbeeldingen vervangen

Plaats nieuwe afbeeldingen in de map `images/`. Houd bij voorkeur dezelfde bestandsnamen aan; dan hoeft de code niet te worden gewijzigd. Een liggend formaat van circa 1200 × 800 pixels en een JPG-kwaliteit van 80–90% werkt goed.

De huidige productfoto’s zijn als projectassets gegenereerd voor deze website.

## WhatsApp en e-mail aanpassen

Open `js/script.js` en wijzig bovenaan:

```js
const SITE_CONFIG = {
  whatsappNumber: "31612345678",
  emailAddress: "voorbeeld@email.nl",
  whatsappMessage: "Hoi! Ik heb een vraag over een handgemaakt haakwerk.",
};
```

Gebruik voor WhatsApp het volledige nummer met landcode, zonder `+`, spaties of streepjes. De links in alle pagina’s en het aanvraagformulier worden automatisch bijgewerkt.

## Structuur

```text
.
├── index.html
├── producten.html
├── aanvragen.html
├── css/style.css
├── js/script.js
├── data/products.json
└── images/
```

Het aanvraagformulier opent de e-mailapp van de bezoeker met alle gegevens vooraf ingevuld. Er is geen server of opslag van persoonsgegevens nodig.
