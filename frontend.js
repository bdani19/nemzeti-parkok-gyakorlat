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


document.addEventListener("DOMContentLoaded", () => { 
  
  let aktualisLista = [...nemzetiParkok];
  
  const container = document.createElement("div");
  container.classList.add("container");
  document.body.append(container);

  const foCim = document.createElement("h1");
  foCim.textContent = "Magyarország Nemzeti Parkjai";
  foCim.classList.add("foCim");
  container.append(foCim);

  const alCim = document.createElement("h3");
  alCim.textContent = "Interaktív elemző és adatlap";
  alCim.classList.add("alCim");
  container.append(alCim);

  const hr = document.createElement("hr");
  container.append(hr);

  const vezerlo = document.createElement("div");
  vezerlo.classList.add("vezerlo");

  const regioValaszto = document.createElement("select");
  regioValaszto.classList.add("regioValaszto");

  const opciok = [
    { szoveg: "Összes régió", ertek: "osszes" },
    { szoveg: "Alföld", ertek: "Alföld" },
    { szoveg: "Dunántúl", ertek: "Dunántúl" },
    { szoveg: "Északi-középhegység", ertek: "Északi-középhegység" }
  ];

  opciok.forEach((oAdat) => {
    const option = document.createElement("option");
    option.value = oAdat.ertek;
    option.textContent = oAdat.szoveg;
    regioValaszto.append(option);
  });

  const novekvoGomb = document.createElement("button");
  novekvoGomb.textContent = "Terület szerint növekvő";
  novekvoGomb.classList.add("rendezesGomb");

  const csokkenoGomb = document.createElement("button");
  csokkenoGomb.textContent = "Terület szerint csökkenő";
  csokkenoGomb.classList.add("rendezesGomb");

  vezerlo.append(regioValaszto, novekvoGomb, csokkenoGomb);
  container.append(vezerlo);

  const hr2 = document.createElement("hr");
  container.append(hr2);

  const statDiv = document.createElement("div");
  statDiv.classList.add("statisztika");
  container.append(statDiv);

  const hr3 = document.createElement("hr");
  container.append(hr3);

  const kartyakCim = document.createElement("h2");
  kartyakCim.textContent = "Nemzeti parkok adatokkal";
  kartyakCim.style.textAlign = "center";
  container.append(kartyakCim);

  const cardContainer = document.createElement("div");
  cardContainer.classList.add("cards-container");
  container.append(cardContainer);

  // - Statisztika rész
  const statCim = document.createElement("h2");
  statCim.textContent = "Statisztika";
  statDiv.append(statCim);

  // Össz terület
  const osszesKartya = document.createElement("div");
  osszesKartya.classList.add("statKartya");
  const osszesCim = document.createElement("h3");
  osszesCim.textContent = "Összes terület";
  const osszesErtek = document.createElement("p");
  osszesKartya.append(osszesCim, osszesErtek);

  // Átlag terület
  const atlagKartya = document.createElement("div");
  atlagKartya.classList.add("statKartya");
  const atlagCim = document.createElement("h3");
  atlagCim.textContent = "Átlagos terület";
  const atlagErtek = document.createElement("p");
  atlagKartya.append(atlagCim, atlagErtek);

  // Legrégebbi park
  const regiKartya = document.createElement("div");
  regiKartya.classList.add("statKartya");
  const regiCim = document.createElement("h3");
  regiCim.textContent = "Legrégebbi park";
  const regiErtek = document.createElement("p");
  regiKartya.append(regiCim, regiErtek);

  // Legnagyobb park
  const legnagyobbKartya = document.createElement("div");
  legnagyobbKartya.classList.add("statKartya");
  const legnagyobbCim = document.createElement("h3");
  legnagyobbCim.textContent = "Legnagyobb park";
  const legnagyobbErtek = document.createElement("p");
  legnagyobbKartya.append(legnagyobbCim, legnagyobbErtek);

  statDiv.append(osszesKartya, atlagKartya, regiKartya, legnagyobbKartya);

  let kartyak = [];

  function parkok(lista) {
    
    kartyak.forEach((kartya) => {
      kartya.remove();
    });
    kartyak = [];

    lista.forEach((park) => {
      const kartya = document.createElement("div");
      kartya.classList.add("card");

      const nev = document.createElement("h3");
      nev.textContent = park.nev;

      const alapitas = document.createElement("p");
      alapitas.textContent = "Alapítás éve: " + park.alapitas;

      const terulet = document.createElement("p");
      terulet.textContent = "Terület: " + park.terulet + " ha";

      const regio = document.createElement("span");
      regio.textContent = "Régió: " + park.regio;
      regio.classList.add("regioSzoveg");

      kartya.append(nev, alapitas, terulet, regio);
      cardContainer.append(kartya);
      kartyak.push(kartya);
    });
  }

  function statisztika(lista) {
    osszesErtek.textContent = osszesTerulet(lista) + " ha";
    atlagErtek.textContent = atlagTerulet(lista) + " ha";
    regiErtek.textContent = legregebbiPark(lista);
    legnagyobbErtek.textContent = legnagyobbPark(lista);
  }

  
 novekvoGomb.addEventListener("click", () => {

    aktualisLista = rendezNovekvo(aktualisLista);

    parkokMegjelenitese(aktualisLista);
    statisztikaMegjelenitese(aktualisLista);

  });

  csokkenoGomb.addEventListener("click", () => {

    aktualisLista = rendezCsokkeno(aktualisLista);

    parkokMegjelenitese(aktualisLista);
    statisztikaMegjelenitese(aktualisLista);

  });

  regioValaszto.addEventListener("change", () => {
    aktualisLista = szuresRegio(nemzetiParkok, regioValaszto.value);

    parkokMegjelenitese(aktualisLista);
    statisztikaMegjelenitese(aktualisLista);
  });


  parkok(aktualisLista);
  statisztika(aktualisLista);
});
