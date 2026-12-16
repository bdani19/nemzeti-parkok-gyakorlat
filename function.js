
  const osszesTerulet = (lista) => {
    let osszeg = 0;
    lista.forEach((park) => {
      osszeg += park.terulet;
    });
    return osszeg;
  };

  const atlagTerulet = (lista) => {
    if (lista.length === 0) return "0.00";
    const osszeg = osszesTerulet(lista);
    return (osszeg / lista.length).toFixed(2);
  };

  const legregebbiPark = (lista) => {
    if (lista.length === 0) return "Nincs adat";
    let minPark = lista[0];
    for (let i = 1; i < lista.length; i++) {
      if (lista[i].alapitas < minPark.alapitas) {
        minPark = lista[i];
      }
    }
    return `${minPark.nev} (${minPark.alapitas})`;
  };

  const legnagyobbPark = (lista) => {
    
    let maxPark = lista[0];
    for (let i = 1; i < lista.length; i++) {
      if (lista[i].terulet > maxPark.terulet) {
        maxPark = lista[i];
      }
    }
    return `${maxPark.nev} – ${maxPark.terulet} ha`;
  };

  const rendezNovekvo = (lista) => {
    const masolat = [...lista];
    for (let i = 0; i < masolat.length - 1; i++) {
      for (let j = i + 1; j < masolat.length; j++) {
        if (masolat[i].terulet > masolat[j].terulet) {
          const csere = masolat[i];
          masolat[i] = masolat[j];
          masolat[j] = csere;
        }
      }
    }
    return masolat;
  };

  const rendezCsokkeno = (lista) => {
    const masolat = [...lista];
    for (let i = 0; i < masolat.length - 1; i++) {
      for (let j = i + 1; j < masolat.length; j++) {
        if (masolat[i].terulet < masolat[j].terulet) {
          const csere = masolat[i];
          masolat[i] = masolat[j];
          masolat[j] = csere;
        }
      }
    }
    return masolat;
  };