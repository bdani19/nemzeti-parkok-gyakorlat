# Gyakorlati Projektfeladat: Interaktív Magyar Nemzeti Parkok Adatlap

**Összpontszám:** 100 pont  
**Célcsoport:** 11. évfolyam (Webprogramozás és JavaScript alapok)

**A feladat célja:**  
Ebben a projektben egy modern, egyoldalas webalkalmazást fogsz készíteni Magyarország nemzeti parkjairól. A feladat különlegessége, hogy a HTML fájlod törzse (`<body>`) teljesen üres marad: minden szöveget, címsort, legördülő menüt és kártyát **JavaScript segítségével** fogsz létrehozni és megjeleníteni a képernyőn. Emellett a programozás legfontosabb alapalgoritmusait (összegzés, átlagolás, minimum- és maximumkiválasztás, szűrés, valamint **cserés vagy buborékrendezés**) is alkalmaznod kell a megadott adatokon.

---

## Elméleti összefoglaló és segédlet (Tananyag)

Mielőtt nekikezdesz a kódolásnak, nézd át az alábbi alapfogalmakat, amelyekre a feladat megoldása során szükséged lesz!

### 1. Objektumok tömbje (Adatszerkezet)
A programozásban gyakran tárolunk összetartozó adatokat **objektumokban** (`{ kulcs: érték }`), ezeket pedig egy **tömbbe** (`[ ... ]`) rendezzük.

```javascript
const nemzetiParkok = [
  { nev: "Hortobágyi Nemzeti Park", alapitas: 1973, terulet: 80957, regio: "Alföld" },
  { nev: "Kiskunsági Nemzeti Park", alapitas: 1975, terulet: 50641, regio: "Alföld" },
  { nev: "Bükki Nemzeti Park", alapitas: 1977, terulet: 43169, regio: "Északi-középhegység" },
  { nev: "Aggteleki Nemzeti Park", alapitas: 1985, terulet: 20184, regio: "Északi-középhegység" },
  { nev: "Fertő–Hanság Nemzeti Park", alapitas: 1991, terulet: 23891, regio: "Dunántúl" },
  { nev: "Duna–Dráva Nemzeti Park", alapitas: 1996, terulet: 49751, regio: "Dunántúl" },
  { nev: "Körös–Maros Nemzeti Park", alapitas: 1997, terulet: 51246, regio: "Alföld" },
  { nev: "Balaton-felvidéki Nemzeti Park", alapitas: 1997, terulet: 57019, regio: "Dunántúl" },
  { nev: "Duna–Ipoly Nemzeti Park", alapitas: 1997, terulet: 60676, regio: "Északi-középhegység" },
  { nev: "Őrségi Nemzeti Park", alapitas: 2002, terulet: 44048, regio: "Dunántúl" }
];
```

### 2. Hogyan nyerjük ki az adatokat az objektumokból?
Ha egy tömb eleme egy objektum, a **pont-operátorral** (`.`) hivatkozhatsz a tulajdonságaira:

```javascript
// Egy adott elem (pl. a legelső, 0-s indexű) adatainak elérése:
console.log(nemzetiParkok[0].nev);     // "Hortobágyi Nemzeti Park"
console.log(nemzetiParkok[0].terulet); // 80957

// A teljes tömb bejárása forEach ciklussal:
nemzetiParkok.forEach((park) => {
  console.log(`${park.nev} (${park.alapitas}) - Terület: ${park.terulet} ha`);
});
```

### 3. HTML elemek létrehozása és fűzése (DOM manipuláció)
JavaScriptből három lépésben tudsz új elemet tenni a weboldalra:
1. **Létrehozás:** `const cim = document.createElement("h1");`
2. **Tartalom és osztály megadása:** `cim.textContent = "Címsor";` és `cim.classList.add("fo-cim");`
3. **Hozzáfűzés a szülőelemhez:** `kontener.append(cim);`

### 4. Programozási tételek és rendezések JavaScriptben
* **Összegzés és átlagolás:** Egy `let osszeg = 0;` változóhoz ciklusban hozzáadjuk az elemek értékét (`osszeg += park.terulet`), majd elosztjuk a darabszámmal (`osszeg / lista.length`).
* **Minimum / Maximum kiválasztás:** Feltételezzük, hogy a lista legelső eleme (`lista[0]`) a legkisebb/legnagyobb, majd ciklusban összehasonlítjuk a többivel.
* **Szűrés (`.filter()`):** Létrehoz egy új tömböt csak azokból az elemekből, amelyekre igaz a feltétel:
  ```javascript
  const szurtLista = nemzetiParkok.filter((park) => park.regio === "Alföld");
  ```
* **Rendezési algoritmusok (Egyszerű cserés vagy Buborékrendezés):**  
  Fontos, hogy objektumok tömbjénél **az egész objektumot cseréljük meg**, de az összehasonlítást egy konkrét tulajdonság (pl. `terulet`) alapján végezzük! A beépített `.sort()` helyett írd meg a tanult algoritmusok egyikét:

  ```javascript
  // Példa: Egyszerű cserés rendezés (növekvő sorrend terület alapján)
  // Először érdemes másolatot készíteni a tömbről: const masolat = [...lista];
  for (let i = 0; i < masolat.length - 1; i++) {
    for (let j = i + 1; j < masolat.length; j++) {
      if (masolat[i].terulet > masolat[j].terulet) {
        let csere = masolat[i];
        masolat[i] = masolat[j];
        masolat[j] = csere;
      }
    }
  }
  ```

---

## Részfeladatok

### 1. Részfeladat: Alapbeállítások és Környezet (10 pont)
* **1.1. Biztonságos szkriptbetöltés (5 pont):**  
  Készíts egy `index.html` és egy `style.css` fájlt. A HTML fájl `<head>` részében linkeld be a stíluslapot (`<link rel="stylesheet" href="style.css">`), valamint a `script.js` fájlt a `defer` attribútummal (`<script src="script.js" defer></script>`).
* **1.2. Kódvédelem DOM eseménnyel (5 pont):**  
  A `script.js` fájlban az összes DOM-műveletet helyezd egy `DOMContentLoaded` eseménykezelő belsejébe (`document.addEventListener("DOMContentLoaded", () => { ... });`).

### 2. Részfeladat: Struktúraépítés és az Üres Törzs Elve (10 pont)
* **2.1. Szigorúan üres HTML (5 pont):**  
  Az `index.html` fájl `<body>` és `</body>` tagjei közé **semmilyen** HTML elemet ne írj kézzel!
* **2.2. Fő konténer felépítése (5 pont):**  
  JavaScriptben hozz létre egy fő keretező `div` elemet, adj neki egy `"container"` nevű CSS osztályt, majd az `.append()` metódussal fűzd hozzá a `document.body`-hoz.

### 3. Részfeladat: Fejléc, Szűrő- és Rendezéspanel (20 pont)
* **3.1. Címsor és szűrő menü létrehozása (10 pont):**  
  Hozz létre egy `<h1>` elemet **„Magyarország Nemzeti Parkjai”** szöveggel. Hozz létre egy vezérlőpanelt (`div.vezerlo`), amelyben helyezz el egy `<select>` elemet a régiók szűréséhez (*Összes régió* `value="osszes"`, *Alföld*, *Dunántúl*, *Északi-középhegység*).
* **3.2. Rendezési gombok létrehozása (10 pont):**  
  A vezérlőpanelen belül hozz létre két `<button>` elemet a terület szerinti rendezéshez:
  * **„Terület szerint növekvő”**
  * **„Terület szerint csökkenő”**

### 4. Részfeladat: Kártyák Generálása és Programozási Tételek (30 pont)
* **4.1. Kártyák generálása függvénnyel – `parkokMegjelenitese(lista)` (10 pont):**  
  Hozz létre egy tárolót a kártyáknak (`div.cards-container`). Írj egy `parkokMegjelenitese(lista)` függvényt, amely `forEach` ciklussal minden nemzeti parkhoz készít egy kártyát (`div.card`). A kártyán jelenjen meg a park neve (`<h3>`), alapítási éve (`<p>`), területe hektárban (`<p>`) és régiója (`<span>`).
* **4.2. Statisztikai függvények (20 pont):**  
  Hozz létre egy statisztikai panelt (`div.statisztika`), és írd meg az alábbi **négy különálló, `return` értékkel rendelkező függvényt** (5-5 pont):
  * `osszesTerulet(lista)`: Összegzés tételével visszaadja a parkok összterületét.
  * `atlagTerulet(lista)`: Átlagolás tételével visszaadja az átlagos területet 2 tizedesjegyre kerekítve (`.toFixed(2)`).
  * `legregebbiPark(lista)`: Minimum kiválasztással visszaadja a legkorábban alapított park nevét és évszámát (pl. `"Hortobágyi Nemzeti Park (1973)"`).
  * `legnagyobbPark(lista)`: Maximum kiválasztással visszaadja a legnagyobb területű park nevét és méretét (pl. `"Hortobágyi Nemzeti Park – 80957 ha"`).

### 5. Részfeladat: Interaktivitás – Szűrés és Rendezés Megvalósítása (20 pont)
* **5.1. Szűrés régió alapján (8 pont):**  
  Köss egy `change` eseménykezelőt a `<select>` elemre. A kiválasztott érték alapján `.filter()` metódussal szűrd le a tömböt (ha `"osszes"`, az eredeti tömb maradjon). Frissítsd a kártyákat és a statisztikai dobozt is! *(Tipp: tárold el egy `let aktualisLista = [...nemzetiParkok];` változóban az éppen megjelenített listát, hogy a rendezés is ezen dolgozzon!)*
* **5.2. Cserés vagy buborékrendezés megvalósítása (12 pont):**  
  Írj két rendező függvényt (`rendezNovekvo(lista)` és `rendezCsokkeno(lista)`) vagy egy paraméterezhető függvényt, amely **egyszerű cserés rendezéssel vagy buborékrendezéssel** rendezi sorba az `aktualisLista` elemeit `terulet` szerint!  
  *(Megjegyzés: A beépített `.sort()` metódus használata itt nem elfogadott!)*  
  Köss `click` eseménykezelőt a két gombra, amelyek meghívják a megfelelő rendezést, majd újrarajzolják a kártyákat.

### 6. Részfeladat: Kódminőség és Modern Szintaxis (10 pont)
* **6.1. Modern változók és függvények (5 pont):**  
  Tilos a `var` kulcsszó használata; kizárólag `const` és `let` engedélyezett. Az eseménykezelőkhöz és a tömbmetódusokhoz (`forEach`, `filter`) használj nyílfüggvényeket (`() => {}`).
* **6.2. Logika és megjelenés szétválasztása (5 pont):**  
  A `script.js` fájlban ne használj inline stílusokat (`elem.style...`). Minden megjelenést (színeket, elrendezést pl. Flexbox/Grid segítségével, gombok stílusát) a `style.css` fájlban definiálj osztályok alapján!