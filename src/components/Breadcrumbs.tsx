import Link from 'next/link';
import type { Crumb } from '@/lib/schema';

interface BreadcrumbsProps {
  crumbs: Crumb[];
}

export default function Breadcrumbs({ crumbs }: BreadcrumbsProps) {
  return (
    <nav className="breadcrumbs container" aria-label="Breadcrumb">
      <ol>
        {crumbs.map((c, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <li key={c.path} aria-current={isLast ? 'page' : undefined}>
              {isLast ? c.name : <Link href={c.path}>{c.name}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
