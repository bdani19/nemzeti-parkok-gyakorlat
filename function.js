function osszesTerulet(lista) {
  let osszeg = 0;

  for (let i = 0; i < lista.length; i++) {
        osszeg = osszeg + lista[i].terulet;
    }
    return osszeg;
}

function atlagTerulet(lista) {

    let osszeg = osszesTerulet(lista);
    let atlag = osszeg / lista.length;

    return atlag.toFixed(2);
}

function legregebbiPark(lista) {

    let legregebbi = lista[0];

    lista.forEach((park) => {

      if (park.alapitas < legregebbi.alapitas) {
        legregebbi = park;
      }

    });
    return legregebbi.nev + " " + legregebbi.alapitas;
}

function legnagyobbPark(lista) {

    let legnagyobb = lista[0];

    lista.forEach((park) => {

      if (park.terulet > legnagyobb.terulet) {
        legnagyobb = park;
      }

    });
    return legnagyobb.nev + " " + legnagyobb.terulet;
}

function szuresRegio(lista, regio) {
  const eredmeny = [];

  lista.forEach((park) => {
    if (regio === "osszes" || park.regio === regio) {
      eredmeny.push(park);
    }
  });

  return eredmeny;
}

function rendezNov(lista) {
    let lista_masolat = [...lista];

    for (let i = 0; i < lista_masolat.length - 1; i++) {
        
        for (let x = i + 1; x < lista_masolat.length; x++) {

            if (lista_masolat[i].terulet > lista_masolat[x].terulet) {
                let valt = lista_masolat[i];
                lista_masolat[i] = lista_masolat[x];
                lista_masolat[x] = valt;
            }

        }
    }
    return lista_masolat;;
}

function rendezCsokk(lista) {
    let lista_masolat = [...lista];

    for (let i = 0; i < lista_masolat.length - 1; i++) {
        
        for (let j = i + 1; j < lista_masolat.length; j++) {

            if (lista_masolat[i].terulet < lista_masolat[j].terulet) {
                let valt = lista_masolat[i];
                lista_masolat[i] = lista_masolat[j];
                lista_masolat[j] = valt;
            }

        }
    }
    return lista_masolat;
}
