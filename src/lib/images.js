// Curated real photography (Unsplash), categorized for the redesign.
const u = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: u('photo-1565299624946-b28f40a0ae38', 2000),

  pinkPizza: u('photo-1593504049359-74330189a345', 2000),

  craft: [
    { src: u('photo-1571997478779-2adcbbe9ab2f', 1000), alt: 'Pizze margherita tuż po wyjęciu z pieca, czekające na pokrojenie' },
    { src: u('photo-1542834369-f10ebf06d3e0', 1000), alt: 'Roztopiony ser ściągany z gorącej pizzy' },
    { src: u('photo-1590947132387-155cc02f3212', 1000), alt: 'Pizza z grzybami i rukolą na ciemnym drewnianym blacie' },
    { src: u('photo-1513104890138-7c749659a591', 1000), alt: 'Pizza z pomidorkami i rozmarynem widziana z góry' },
    { src: u('photo-1564936281291-294551497d81', 1000), alt: 'Pizza margherita na stole w restauracji, w tle kieliszek wina' },
    { src: u('photo-1571407970349-bc81e7e96d47', 1000), alt: 'Goście biorący kawałki pizzy z drewnianej deski' },
  ],

  menu: {
    rozowa: u('photo-1542834369-f10ebf06d3e0', 1200),
    margherita: u('photo-1574071318508-1cdbab80d002', 1200),
    marinara: u('photo-1513104890138-7c749659a591', 1200),
    burrata: u('photo-1601924994987-69e26d50dc26', 1200),
    nduja: u('photo-1571066811602-716837d681de', 1200),
    pistacchio: u('photo-1590947132387-155cc02f3212', 1200),
  },

  boulevard: u('photo-1543783207-ec64e4d95325', 2000),

  atmosphere: {
    table: u('photo-1564936281291-294551497d81', 1600),
    guests: u('photo-1571407970349-bc81e7e96d47', 1600),
  },

  about: {
    hero: u('photo-1574071318508-1cdbab80d002', 2000),
    pinkPizza: u('photo-1593504049359-74330189a345', 1600),
  },

  contact: {
    hero: u('photo-1564936281291-294551497d81', 2000),
  },

  gallery: [
    { src: u('photo-1565299624946-b28f40a0ae38', 1400), alt: 'Pizza z ciągnącym się serem, dramatyczne światło' },
    { src: u('photo-1593504049359-74330189a345', 1400), alt: 'Kawałek pizzy unoszony z parującego dania' },
    { src: u('photo-1571997478779-2adcbbe9ab2f', 1400), alt: 'Dwie pizze margherita prosto z pieca' },
    { src: u('photo-1542834369-f10ebf06d3e0', 1400), alt: 'Roztopiony ser na gorącej pizzy' },
    { src: u('photo-1574071318508-1cdbab80d002', 1400), alt: 'Pizza margherita z brzegiem leoparda na marmurowym blacie' },
    { src: u('photo-1601924994987-69e26d50dc26', 1400), alt: 'Pizza z burratą i rukolą na drewnianej desce' },
    { src: u('photo-1571066811602-716837d681de', 1400), alt: 'Pizza z oliwkami i jajkiem, ciemne tło' },
    { src: u('photo-1590947132387-155cc02f3212', 1400), alt: 'Pizza z grzybami, rukolą i czosnkiem' },
    { src: u('photo-1513104890138-7c749659a591', 1400), alt: 'Pizza z pomidorkami koktajlowymi i rozmarynem' },
    { src: u('photo-1564936281291-294551497d81', 1400), alt: 'Pizza margherita na stole, w tle kieliszek wina' },
    { src: u('photo-1571407970349-bc81e7e96d47', 1400), alt: 'Goście sięgający po kawałki pizzy' },
    { src: u('photo-1543783207-ec64e4d95325', 1400), alt: 'Panorama miasta o zachodzie słońca' },
  ],
};
