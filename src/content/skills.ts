const logos = '/img/brands';

export interface Skill {
  name: string;
  logo: string;
}

interface SkillGroup {
  id: 'tech' | 'tools';
  label: string;
  skills: Skill[];
}

export const skillGroups = [
  {
    id: 'tech',
    label: 'Técnicas',
    skills: [
      { name: 'C#', logo: `${logos}/C_Sharp_Logo_2023.svg.png` },
      { name: '.NET', logo: `${logos}/Microsoft_.NET_logo.png` },
      { name: 'HTML5', logo: `${logos}/html5-original.svg` },
      { name: 'CSS3', logo: `${logos}/css3-original.svg` },
      { name: 'JavaScript', logo: `${logos}/javascript-original.svg` },
      { name: 'Bootstrap', logo: `${logos}/Bootstrap_logo.svg.png` },
      { name: 'Node.js', logo: `${logos}/nodejs-original.svg` },
      { name: 'Tailwind', logo: `${logos}/Tailwind_CSS_Logo.svg.png` },
      { name: 'MySQL', logo: `${logos}/mysql-original.svg` },
      { name: 'Eleventy', logo: `${logos}/11ty.svg` },
    ],
  },
  {
    id: 'tools',
    label: 'Herramientas',
    skills: [
      { name: 'Unity', logo: `${logos}/unity-original.svg` },
      { name: 'VS Studio', logo: `${logos}/Visual_Studio_Icon_2022.svg.png` },
      { name: 'VS Code', logo: `${logos}/vscode-original.svg` },
      { name: 'Git', logo: `${logos}/git-original.svg` },
      { name: 'GitHub', logo: `${logos}/github-original.svg` },
      { name: 'Figma', logo: `${logos}/figma-original.svg` },
      { name: 'Trello', logo: `${logos}/trello.svg` },
      { name: 'Miro', logo: `${logos}/miro.png` },
      { name: 'Notion', logo: `${logos}/Notion_app_logo.png` },
    ],
  },
] satisfies SkillGroup[];
