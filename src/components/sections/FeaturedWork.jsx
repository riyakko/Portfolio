import { useMemo, useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/projects';
import { FilterBar } from '../ui/FilterBar';
import { ProjectCard } from '../ui/ProjectCard';
import { ProjectModal } from '../ui/ProjectModal';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function FeaturedWork() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <section
      id="work"
      className="mx-auto max-w-[1160px] border-t border-[var(--border-subtle)] px-6 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Click any project to inspect architecture notes, stack details, and links."
          action={
            <FilterBar
              options={PROJECT_CATEGORIES}
              active={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter projects by category"
            />
          }
        />
      </Reveal>

      <div
        key={activeCategory}
        className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {visibleProjects.map((project, index) => (
          <Reveal key={project.id} delay={Math.min(index * 60, 180)}>
            <ProjectCard project={project} onSelect={setSelectedProject} />
          </Reveal>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
