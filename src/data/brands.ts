export interface Brand {
  name: string;
}

// Wordmarks only — no logo image assets shipped, so these render as styled text.
export const brands: Brand[] = [
  { name: 'Midea' },
  { name: 'Mitsubishi Heavy Industries' },
  { name: 'Daikin' },
  { name: 'LG' },
  { name: 'Samsung' },
  { name: 'Toshiba' },
  { name: 'Panasonic' },
  { name: 'Fujitsu' },
  { name: 'Haier' },
  { name: 'Mitsubishi Electric' },
];

export const brandNames = brands.map((b) => b.name);
