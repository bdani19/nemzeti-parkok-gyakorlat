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