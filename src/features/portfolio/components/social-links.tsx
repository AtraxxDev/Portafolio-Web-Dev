import { socialLabels, socialLinks } from '@/content/links';
import { withSiteBasePath } from '@/lib/site-path';

type Platform = keyof typeof socialLinks;
const featuredPlatforms: Platform[] = ['linkedin', 'github', 'itch'];
const allPlatforms = Object.keys(socialLinks) as Platform[];

export function SocialLinks({ all = false }: { all?: boolean }) {
  const platforms = all ? allPlatforms : featuredPlatforms;

  return (
    <ul
      aria-label="Perfiles y redes"
      className={`flex flex-wrap ${all ? 'gap-1.5' : 'gap-2'}`}
    >
      {platforms.map((platform) => {
        const href = socialLinks[platform];
        if (!href) return null;

        const label = socialLabels[platform];
        const file = platform === 'itch' ? 'itch-io' : platform;

        return (
          <li key={platform}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={label}
              className={`inline-flex size-11 items-center justify-center rounded-md border text-ink motion-safe:transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent ${all ? 'border-transparent bg-paper-alt' : 'border-rule bg-surface'}`}
            >
              <span
                aria-hidden="true"
                className="size-5 shrink-0 bg-current mask-contain mask-center mask-no-repeat forced-colors:bg-[LinkText] forced-colors:forced-color-adjust-none"
                style={{
                  maskImage: `url(${withSiteBasePath(`/img/brands/social/${file}.svg`)})`,
                }}
              />
              <span className="sr-only">{label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
