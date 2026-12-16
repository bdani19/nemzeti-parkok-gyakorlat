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