import { FeaturedGame } from '@/features/portfolio/components/featured-game';
import { PortfolioIntro } from '@/features/portfolio/components/portfolio-intro';
import { AboutSection } from '@/features/portfolio/components/about-section';
import { ProjectList } from '@/features/portfolio/components/project-list';
import { ExpertiseSection } from '@/features/portfolio/components/expertise-section';
import { ExperienceTimeline } from '@/features/portfolio/components/experience-timeline';
import { ContactSection } from '@/features/portfolio/components/contact-section';
import {
  SectionHeading,
  sectionHeadingGap,
  wrap,
  sectionSpace,
} from '@/features/portfolio/components/editorial';
export default function HomePage() {
  return (
    <>
      <FeaturedGame />
      <PortfolioIntro />
      <section
        id="projects"
        aria-labelledby="projects-title"
        className={`${wrap} ${sectionSpace}`}
      >
        <SectionHeading id="projects-title">
          Proyectos seleccionados
        </SectionHeading>
        <div className={sectionHeadingGap}>
          <ProjectList />
        </div>
      </section>
      <AboutSection />
      <ExpertiseSection />
      <ExperienceTimeline />
      <ContactSection />
    </>
  );
}
