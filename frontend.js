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

const foCim = document.createElement("h1");
foCim.textContent = "Nemzeti Parkok";
document.body.append(foCim);

const alCim = document.createElement("h2");
alCim.textContent = "Interaktív elemző és adatlap";
document.body.append(alCim);


