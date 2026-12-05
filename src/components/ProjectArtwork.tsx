import { ChartNoAxesCombined, Languages, ScanLine, Workflow } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

const projectIcons = {
  'Agentic AI': Workflow,
  'Data Science': ChartNoAxesCombined,
  NLP: Languages,
  'Computer Vision': ScanLine,
};

export function ProjectArtwork({ project }: { project: ProjectItem }) {
  const Icon = projectIcons[project.category];
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-[#0e141d] text-[#89aacc]"
      style={{
        backgroundImage: 'radial-gradient(ellipse at center, #263c56, transparent 72%), linear-gradient(#89aacc12 1px, transparent 1px), linear-gradient(90deg, #89aacc12 1px, transparent 1px)',
        backgroundSize: '100% 100%, 26px 26px, 26px 26px',
      }}
    >
      <Icon className="h-16 w-16 sm:h-24 sm:w-24" strokeWidth={1} />
    </div>
  );
}
