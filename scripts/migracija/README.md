# Prenos artikala sa starog sajta

`podaci/` sadrži spremne kolekcije: 6 kategorija, 98 proizvoda, 14 preusmerenja starih adresa.

## 1. Mediji
Raspakuj `tophelanke_mediji.zip` u koren projekta (nastaju `src/public/images/products` i `src/public/videos`).
Ti folderi nisu u git-u, pa ih na server moraš kopirati posebno.

Ako se stare slike kasnije promene, ponovo ih obradiš sa:
`node scripts/migracija/slike.mjs <folder slika> <folder videa>`

## 2. Baza (bira jedan način)
Skripta (proverava svaki dokument, ne gazi postojeće):

    node --env-file=.env scripts/migracija/uvezi.mjs            # proba
    node --env-file=.env scripts/migracija/uvezi.mjs --upisi    # upis
    # --upisi --zameni prepisuje i ranije uvezene dokumente (gubiš izmene iz admina)

Ili direktno, `mongoimport` (zameni adresu baze svojom iz `.env`):

    cd scripts/migracija/podaci
    URI="mongodb://localhost:27017/tophelanke_shop?replicaSet=rs0"
    mongoimport --uri="$URI" --collection=categories --file=categories.json --jsonArray
    mongoimport --uri="$URI" --collection=products   --file=products.json   --jsonArray
    mongoimport --uri="$URI" --collection=redirects  --file=redirects.json  --jsonArray

Nova baza mora imati i uloge: `npm run seed:roles`.

## Šta je kako prevedeno
- status `not-published` → neaktivan; `featured` → oznaka Istaknuto; `action` → oznaka Na akciji,
  cena = `actionPrice`, stara cena = `price`. Bez statusa `action` važi `price`.
- `amount` → zalihe; `backorder.isAllowed` → dostupno po narudžbini; `keyWords` → SEO ključne reči;
  `description` → pasus u dugom opisu; upSell + crossSell → povezani proizvodi; veličina `Uni` → `Univerzalna`.
- Popunjavanja tipa "n", "m", "Treba dodati opis" i `placeholder.png` su izostavljeni.
- Kategorije su izvedene iz naziva (stare kategorije i tagovi nisu u eksportu; tagovi nisu preneti).
- Nisu preneti: wishlist, narudžbine "po narudžbini", partneri, brojači prodaje i povrata.
- Detalji po artiklu: `podaci/izvestaj.json`.

Napomena: `podaci/redirects.json` ima ručno ispravljene ciljeve (živi slugovi prodavnice). Ponovno pokretanje `pretvori.mjs` ih vraća na kratke slugove, pa posle toga pokreni `scripts/seed-redirects.js`.

Skripta za pretvaranje: `node scripts/migracija/pretvori.mjs <odeca.items.json>`
