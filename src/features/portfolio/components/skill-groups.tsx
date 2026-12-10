import Image from 'next/image';
import { AppWindow, Braces, Gamepad2, Palette, Wrench } from 'lucide-react';
import { skillGroups } from '@/content/skills';

const groupStyle = {
  languages: { icon: Braces, span: 'lg:col-span-4' },
  engines: { icon: Gamepad2, span: 'lg:col-span-4' },
  design: { icon: Palette, span: 'lg:col-span-4' },
  web: { icon: AppWindow, span: 'lg:col-span-6' },
  tools: { icon: Wrench, span: 'lg:col-span-6' },
};

export function SkillGroups() {
  return (
    <dl className="grid gap-3 md:grid-cols-2 lg:grid-cols-12">
      {skillGroups.map((group) => {
        const { icon: Icon, span } = groupStyle[group.id];
        return (
          <div
            data-reveal
            key={group.id}
            className={`rounded-xl border border-rule bg-surface p-4 sm:p-5 ${span}`}
          >
            <dt className="mb-3 flex items-center gap-2 text-base font-bold">
              <Icon
                size={18}
                aria-hidden="true"
                className="shrink-0 text-accent"
              />
              {group.label}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5 text-sm font-medium text-ink">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex min-h-9 max-w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-md border border-rule bg-paper/45 px-2.5 py-1"
                  >
                    <Image
                      src={skill.logo}
                      alt=""
                      width={17}
                      height={17}
                      unoptimized
                      className={`size-[17px] shrink-0 object-contain ${skill.invertLogo ? 'invert' : ''}`}
                    />
                    {skill.name}
                    {skill.note && (
                      <span className="text-xs font-normal text-muted">
                        {skill.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
