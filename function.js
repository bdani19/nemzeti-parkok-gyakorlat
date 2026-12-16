function osszesTerulet(lista) {
  let osszeg = 0;

  for (let i = 0; i < lista.length; i++) {
        osszeg = osszeg + lista[i].terulet;
    }
    return osszeg;
}