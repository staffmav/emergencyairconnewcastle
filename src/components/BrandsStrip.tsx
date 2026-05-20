import { brands } from '@/data/brands';

export default function BrandsStrip() {
  return (
    <ul className="brands" aria-label="Air conditioning brands we service">
      {brands.map((b) => (
        <li key={b.name}>{b.name}</li>
      ))}
    </ul>
  );
}
