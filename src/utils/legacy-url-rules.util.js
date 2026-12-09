// Pravila za stare adrese (prethodni sajt) koja se ne mogu nabrojati u tabeli preusmerenja, jer ih ima
// previše ili ih Google još pamti u oblicima koje ne znamo unapred. Pojedinačni unosi iz tabele (Redirect)
// uvek imaju prednost, ovo se proverava tek kad tabela nema odgovor. Čista funkcija, bez baze.
//
// Pozivaju se samo zahtevi koje nijedna živa ruta nije prihvatila (vidi legacy-url.middleware.js), pa
// pravilo ne može da "pregazi" postojeću stranicu.
const SEGMENT = "([^/]+)";
const RULES = [
  // stari blog: /blog/objava/<slug> -> /blog/<slug> (ako taj članak ne postoji, ostaje običan 404)
  { re: new RegExp(`^/blog/objava/${SEGMENT}/?$`), result: (m) => ({ type: "redirect", target: `/blog/${m[1]}` }) },
  // stare oznake proizvoda i stari proizvodi sa /prodavnica/artikal/: slugovi su promenjeni pri migraciji,
  // a mapirani su u tabeli. Ono što tamo nije stiglo je artikal koji se više ne prodaje.
  { re: /^\/prodavnica\/oznaka(?:\/.*)?$/, result: () => ({ type: "redirect", target: "/prodavnica" }) },
  { re: /^\/prodavnica\/artikal(?:\/.*)?$/, result: () => ({ type: "gone" }) },
  // delovi starog sajta koji ne postoje: forum, widget-i (/delivery, /cmp)
  { re: /^\/forum(?:\/.*)?$/, result: () => ({ type: "gone" }) },
  { re: /^\/delivery(?:\/.*)?$/, result: () => ({ type: "gone" }) },
  { re: /^\/cmp\/?$/, result: () => ({ type: "gone" }) },
  // stara stranica partnerstva
  { re: /^\/partnerstvo\/?$/, result: () => ({ type: "redirect", target: "/partnerski-program" }) },
];

// req.path stiže kodiran (npr. %C5%BE); tabela i pravila rade sa čitljivim oblikom.
export function decodePath(path) {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

export function resolveLegacyPattern(path) {
  const decoded = decodePath(path || "");
  for (const rule of RULES) {
    const match = decoded.match(rule.re);
    if (match) return rule.result(match);
  }
  return null;
}

export default { resolveLegacyPattern, decodePath };
