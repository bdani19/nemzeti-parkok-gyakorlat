function osszesTerulet(lista) {

    let osszeg = 0;

    lista.forEach((park) => {
      osszeg = osszeg + park.terulet;
    });

    return osszeg;
}