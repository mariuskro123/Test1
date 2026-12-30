// Rekkefølgen på leksjonene. Nye leksjoner legges ALLTID til nederst, og temaene veksler.
// Filen til hver leksjon heter <id>.js og ligger i samme mappe.
export const temaer = {
  psykologi: 'Psykologi',
  okonomi: 'Økonomi',
  fakta: 'Fakta',
};

export const indeks = [
  { id: 'tapsaversjon', tema: 'psykologi', tittel: 'Hvorfor tap svir mer enn gevinst gleder', minutter: 4 },
  { id: 'renters-rente', tema: 'okonomi', tittel: 'Når renten begynner å tjene rente', minutter: 4 },
  { id: 'bla-himmel', tema: 'fakta', tittel: 'Hvorfor himmelen er blå', minutter: 4 },
  { id: 'bekreftelsesfellen', tema: 'psykologi', tittel: 'Fellen i å få rett', minutter: 4 },
  { id: 'inflasjon', tema: 'okonomi', tittel: 'Pengene som krymper i skuffen', minutter: 4 },
  { id: 'gps', tema: 'fakta', tittel: 'Hvordan GPS finner deg', minutter: 4 },
  { id: 'spredt-repetisjon', tema: 'psykologi', tittel: 'Lær det igjen, litt senere', minutter: 4 },
  { id: 'alternativkostnad', tema: 'okonomi', tittel: 'Prisen som ikke står på lappen', minutter: 4 },
  { id: 'skuddar', tema: 'fakta', tittel: 'Hvorfor vi trenger skuddår', minutter: 4 },
];
