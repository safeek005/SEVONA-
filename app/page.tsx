import { OpeningExperience } from "@/components/opening/OpeningExperience";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { FeaturedProjects } from "@/components/work/FeaturedProjects";
import { StoryTeaser } from "@/components/story/StoryTeaser";
import { CapabilitiesTeaser } from "@/components/capabilities/CapabilitiesTeaser";
import { ProcessTeaser } from "@/components/process/ProcessTeaser";
import { ContactTeaser } from "@/components/partnership/ContactTeaser";
import { getHeroContent, getFeaturedProjects, getCapabilities, getProcessSteps } from "@/lib/content";

/**
 * The homepage is a teaser for everything else — About, Services,
 * Process, and Contact each get a short preview here and their full
 * treatment on their own dedicated page (/about, /services, /process,
 * /contact). Nothing on this page replays a page's full experience.
 */
export default async function Home() {
  const [heroContent, featuredProjects, capabilities, processSteps] = await Promise.all([
    getHeroContent(),
    getFeaturedProjects(),
    getCapabilities(),
    getProcessSteps(),
  ]);

  return (
    <main>
      <OpeningExperience heroContent={heroContent} />

      <SectionDivider />
      <StoryTeaser />

      <SectionDivider />
      <CapabilitiesTeaser chapters={capabilities} />

      <SectionDivider />
      <ProcessTeaser steps={processSteps} />

      <SectionDivider />
      <FeaturedProjects projects={featuredProjects} />

      <SectionDivider />
      <ContactTeaser />
    </main>
  );
}
