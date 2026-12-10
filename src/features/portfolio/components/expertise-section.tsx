import {
  Box,
  Braces,
  Gamepad2,
  Layers,
  Monitor,
  MonitorSmartphone,
  PanelsTopLeft,
} from 'lucide-react';
import { expertise } from '@/content/skills';
import { SkillGroups } from './skill-groups';
import {
  bodySmall,
  itemHeading,
  SectionHeading,
  sectionHeadingGap,
  sectionSpace,
  subheading,
  wrap,
} from './editorial';

const icons = {
  systems: Layers,
  software: Braces,
  web: Monitor,
  ux: PanelsTopLeft,
  model: Box,
  gameplay: Gamepad2,
  platforms: MonitorSmartphone,
};

export function ExpertiseSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-b border-rule bg-paper"
    >
      <div className={`${wrap} ${sectionSpace}`}>
        <SectionHeading id="skills-title">Especialidades</SectionHeading>
        <ul
          className={`${sectionHeadingGap} grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:[&>li]:col-span-3 lg:[&>li:nth-child(-n+3)]:col-span-4`}
        >
          {expertise.map((item) => {
            const Icon = icons[item.id];

            return (
              <li
                data-reveal
                key={item.id}
                className="flex flex-col rounded-xl border border-rule bg-surface p-4 sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent-soft text-accent">
                    <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
                  </span>
                  <h3 className={`min-w-0 ${itemHeading}`}>{item.title}</h3>
                </div>
                <p className={`${bodySmall} mt-2.5 grow text-muted`}>
                  {item.description}
                </p>
                <p className="mt-3.5 border-s-2 border-accent/75 ps-2.5 text-sm font-medium text-ink">
                  {item.level}
                </p>
              </li>
            );
          })}
        </ul>
        <h3 data-reveal className={`${subheading} mt-12 mb-5 text-accent`}>
          Tecnologías y herramientas
        </h3>
        <SkillGroups />
      </div>
    </section>
  );
}
