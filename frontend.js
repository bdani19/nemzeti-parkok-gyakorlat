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
  foCim.style.textAlign = "center";
  container.append(foCim);

  const alCim = document.createElement("h3");
  alCim.textContent = "Interaktív elemző és adatlap";
  alCim.style.textAlign = "center";
  container.append(alCim)

  const vezerlo = document.createElement("div");
  vezerlo.classList.add("vezerlo");
  vezerlo.style.border = "1px solid black";
  vezerlo.style.borderRadius = '0.5em'; 
  vezerlo.style.marginLeft = '50rem';
  vezerlo.style.marginRight = '50rem';
  vezerlo.style.marginBottom ='2rem';
  vezerlo.style.marginTop ='2rem';
  vezerlo.style.padding = '24px 16px';

  const regioValaszto = document.createElement("select");
  regioValaszto.style.display = "block";
  regioValaszto.style.margin = "0 auto";
  regioValaszto.style.marginBottom = "10px";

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
  novekvoGomb.style.display = "block";
  novekvoGomb.style.margin = "0 auto";
  novekvoGomb.style.marginBottom = "10px";


  const csokkenoGomb = document.createElement("button");
  csokkenoGomb.textContent = "Terület szerint csökkenő";
  csokkenoGomb.style.display = "block";
  csokkenoGomb.style.margin = "0 auto";

  vezerlo.append(regioValaszto, novekvoGomb, csokkenoGomb);
  container.append(vezerlo);



  novekvoGomb.addEventListener("click", () => {
    aktualisLista = rendezNovekvo(aktualisLista);
    parkokMegjelenitese(aktualisLista);
  });

  csokkenoGomb.addEventListener("click", () => {
    aktualisLista = rendezCsokkeno(aktualisLista);
    parkokMegjelenitese(aktualisLista);
  });

  const statDiv = document.createElement("div");
  statDiv.classList.add("statisztika");
  container.append(statDiv);

  const cardContainer = document.createElement("div");
  cardContainer.classList.add("cards-container");
  container.append(cardContainer);

});
