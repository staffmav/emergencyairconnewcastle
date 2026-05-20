import Link from 'next/link';
import { areas as allAreas, type Area } from '@/data/areas';
import { PinIcon } from './icons';

interface AreasGridProps {
  /** Defaults to every area. */
  items?: Area[];
}

export default function AreasGrid({ items = allAreas }: AreasGridProps) {
  return (
    <ul className="areas">
      {items.map((a) => (
        <li key={a.slug}>
          <Link href={`/areas/${a.slug}`}>
            <PinIcon />
            {a.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
