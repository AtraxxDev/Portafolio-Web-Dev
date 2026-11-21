import { skillGroups } from '@/content/skills';

export function SkillGroups() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {skillGroups.map((group) => (
        <div key={group.id} className="space-y-2">
          <h3 className="font-medium">{group.label}</h3>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-neutral-700">
            {group.skills.map((skill) => (
              <li key={skill.name}>{skill.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
