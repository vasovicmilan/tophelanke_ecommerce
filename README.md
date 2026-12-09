# TopHelanke - online prodavnica i blog

Node.js (Express 5, EJS), MongoDB (replica set), Bootstrap 5.3. Domen: https://tophelanke.com (bez www; www se preusmerava)

## Pokretanje
```bash
npm install
pip install fonttools brotli --break-system-packages   # jednom, za ikonice
npm run build:css && npm run build:icons
cp .env.example .env      # popuni
npm run seed:roles        # obavezno, jednom
npm run start-dev
```
Prvi registrovani nalog na praznoj bazi postaje admin.

## Moduli
`ENABLED_MODULES` (podrazumevano `blog,shop`). Modul `booking` (usluge, termini, paketi, zaposleni) je u kodu, ali isključen; poklon vaučeri postoje samo uz njega.

## Varijacije proizvoda
Svaka varijacija ima veličinu, boju (naziv i nijansu), materijal, mere u cm, šifru, cenu i stanje. Naziv varijacije ("M / Crna") nastaje sam.

## Testovi
```bash
npm test
```
Raspored za produkciju: [DEPLOYMENT.md](DEPLOYMENT.md).
