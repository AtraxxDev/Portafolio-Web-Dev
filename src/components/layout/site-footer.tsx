import { profile } from '@/content/profile';

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200">
      <div className="mx-auto max-w-5xl px-5 py-6 text-sm text-neutral-700 sm:px-8">
        <p>
          © {profile.copyrightYear} {profile.name}. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
