# Deployment - TopHelanke

Cloudflare -> ufw -> nginx -> aplikacija (PM2, 127.0.0.1:3002) -> MongoDB.

## 1. Kod i build
```bash
npm install                 # ne --production: build koristi devDependencies
pip install fonttools brotli --break-system-packages   # jednom po serveru
npm run build:css
npm run build:icons         # ponoviti posle dodavanja nove bi-* ikonice
```

## 2. Okruženje
`cp .env.example .env`, pa popuniti:
- `MONGO_URI` - **nova, prazna** baza, mora biti replica set. Ne koristiti bazu stare aplikacije.
- `SESSION_SECRET`, `JWT_SECRET` (`openssl rand -hex 32`), `AES_SECRET` (`openssl rand -hex 16`, tačno 32 karaktera; ne menjati posle prvog pokretanja)
- SMTP podaci
- `BASE_URL=https://tophelanke.com`, `PORT=3002`, `BIND_HOST=127.0.0.1`
- `TRUST_PROXY_HOPS=2` za Cloudflare + nginx, `1` samo za nginx
- `BACKUP_DIR` - zaseban folder za ovu aplikaciju

Početni tekstovi sajta upisuju se u bazu pri prvom pokretanju; posle toga se menjaju u adminu.

## 3. Role i pokretanje
```bash
npm run seed:roles
pm2 start src/server.js --name tophelanke-shop     # jedna instanca, fork režim (bez -i)
pm2 save
```
Ime procesa mora biti jedinstveno na serveru. Aplikacija drži limitere i keševe u memoriji, pa se ne pokreće u cluster režimu.

## 4. nginx
```nginx
server {
    server_name tophelanke.com;
    return 301 https://tophelanke.com$request_uri;
}
server {
    server_name www.tophelanke.com;
    client_max_body_size 25m;
    location / {
        proxy_pass http://127.0.0.1:3002;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
Dodati `listen 443 ssl` i sertifikate (certbot).

## 5. Posle pokretanja
1. Registrovati prvi nalog (postaje admin).
2. `/admin/sajt`: podaci o firmi, hero slika, dostava, valuta, radno vreme.
3. `/admin/sajt/sadrzaj`: pregledati tekstove. **Uslove i politiku privatnosti mora da pregleda pravnik.**
4. Uneti kategorije i proizvode sa varijacijama.
5. Proveriti `/sitemap.xml`, `/robots.txt`, `/llms.txt` i probni email (porudžbina, kontakt forma).
6. Google prijava: u Google konzoli dodati `https://tophelanke.com/prijava/google/callback`.

## 6. Bekap
Cron za `npm run backup:daily` (potrebni `mongodump` i `BACKUP_DIR`). Bar jednom probati vraćanje.

## Ažuriranje
```bash
npm install && npm run build:css && npm run build:icons && pm2 restart tophelanke-shop
```

## Video uputstva

(`/uputstva`): snimaju se i objavljuju na razvojnoj mašini (`npm run tutorials:all`), a gotovi fajlovi se kopiraju u `storage/tutorials` na serveru ili u folder iz `TUTORIALS_DIR`. Folder mora biti van `src/public` i ne ulazi u git. Bez njega stranica radi, samo su kartice označene kao nedostupne. Snimaju se uvek svi scenariji, a sajt prikazuje samo uputstva za module uključene u `ENABLED_MODULES` (`e2e-tutorials/audience.json` -> `modules`). Brend korica je u `e2e-tutorials/brand.json`.
