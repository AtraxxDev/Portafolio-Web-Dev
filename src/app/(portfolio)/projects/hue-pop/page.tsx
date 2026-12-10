import Link from 'next/link';
import { withSiteBasePath } from '@/lib/site-path';
import {
  heading,
  sectionSpace,
  wrap,
} from '@/features/portfolio/components/editorial';

const destination = '/projects/zigzen/';

export default function HuePopPage() {
  return (
    <section className={`${wrap} ${sectionSpace}`}>
      <meta
        httpEquiv="refresh"
        content={`0;url=${withSiteBasePath(destination)}`}
      />
      <h1 className={heading}>ZigZen</h1>
      <Link
        href={destination}
        className="mt-4 inline-block text-accent underline"
      >
        Ir al estudio de caso de ZigZen
      </Link>
    </section>
  );
}
